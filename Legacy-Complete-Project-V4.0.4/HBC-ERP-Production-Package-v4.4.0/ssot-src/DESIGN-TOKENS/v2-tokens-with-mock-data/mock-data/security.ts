import type {
  AppearancePolicyConfig,
  FontFamilyPreset,
  FontWeightScale,
  LayoutSpacingMode,
  SecurityTelemetryEvent,
  SurfaceId,
  UiDensityMode,
  UserRole,
} from './types.ts';

export type LockScope = 'ALL_STAFF_SURFACES' | 'POS_ONLY' | 'MAIN_AND_POS';

export type UnlockMethodPolicy =
  | 'PIN_OR_PASSWORD'
  | 'PASSWORD_ONLY'
  | 'PIN_FOR_POS_PASSWORD_FOR_ADMIN';

export type CustomLockTrigger =
  | 'IDLE'
  | 'SALE_COMPLETE'
  | 'CASH_CLOSE'
  | 'TAB_HIDDEN'
  | 'NIGHT_CURFEW';

export interface CustomLockRule {
  id: string;
  name: string;
  surface: 'ALL' | SurfaceId;
  trigger: CustomLockTrigger;
  thresholdSec?: number;
  startHour?: number;
  endHour?: number;
  action: 'LOCK_SCREEN' | 'LOCK_POS' | 'REQUIRE_PASSWORD';
  enabled: boolean;
  notes?: string;
}

export interface LockPolicyConfig {
  idleTimeoutSec: number; // 0 disables global idle auto-lock; default 120
  posIdleTimeoutSec: number; // dedicated stricter idle timeout for SURF-POS; default 60
  lockScope: LockScope;
  lockOnWindowBlur: boolean;
  blurGraceSec: number;
  lockOnDrawerClose: boolean;
  lockAfterPosSale: boolean;
  lockOnOfflineExpiry: boolean;
  unlockMethod: UnlockMethodPolicy;
  maxFailedAttempts: number; // default 5 per PRD-AUTH-002
  lockoutDurationSec: number; // default 60 per PRD-AUTH-002
  customRules: CustomLockRule[];
}

export interface StaffAccount {
  id: string;
  staffCode: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  branchId: string;
  status: 'ACTIVE' | 'SUSPENDED';
  passwordHash: string;
  pinHash: string;
  hasPin: boolean;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  twoFactorEnabled?: boolean;
  totpSecret?: string;
  cnic?: string;
  deviceAlias?: string;
  lastLoginAt?: string;
  createdAt: string;
}

export interface PublicStaffProfile {
  id: string;
  staffCode: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  branchId: string;
  status: 'ACTIVE' | 'SUSPENDED';
  hasPin: boolean;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  twoFactorEnabled?: boolean;
  cnic?: string;
  deviceAlias?: string;
  lastLoginAt?: string;
}

export interface ActiveTerminalSession {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  branchId: string;
  deviceCode: string;
  surface: SurfaceId;
  startedAt: string;
  lastActiveAt: string;
  locked: boolean;
  lockReason?: string;
}

const SECRET_SALT = 'HA_ERP_V3_SECURE_SALT_2026';

/**
 * Deterministic salted multi-round FNV-1a digest usable in browser, Node server, and node:test.
 */
export function hashSecret(raw: string): string {
  const input = `${SECRET_SALT}:${raw}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let round = 0; round < 3; round++) {
    for (let i = 0; i < input.length; i++) {
      const code = input.charCodeAt(i) ^ (round * 31);
      h1 ^= code;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (code + i + round) & 0xff;
      h2 = Math.imul(h2, 0x85ebca6b);
    }
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `v1$${part1}${part2}`;
}

export function verifySecret(raw: string, storedHash: string): boolean {
  if (!raw || !storedHash) return false;
  return hashSecret(raw) === storedHash;
}

export function toPublicStaffProfile(account: StaffAccount): PublicStaffProfile {
  return {
    id: account.id,
    staffCode: account.staffCode,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    role: account.role,
    branchId: account.branchId,
    status: account.status,
    hasPin: account.hasPin,
    emailVerified: account.emailVerified ?? true,
    phoneVerified: account.phoneVerified ?? true,
    cnic: account.cnic,
    deviceAlias: account.deviceAlias,
    lastLoginAt: account.lastLoginAt,
  };
}

export function createDefaultLockPolicy(): LockPolicyConfig {
  return {
    idleTimeoutSec: 120,
    posIdleTimeoutSec: 60,
    lockScope: 'ALL_STAFF_SURFACES',
    lockOnWindowBlur: false,
    blurGraceSec: 15,
    lockOnDrawerClose: true,
    lockAfterPosSale: false,
    lockOnOfflineExpiry: true,
    unlockMethod: 'PIN_OR_PASSWORD',
    maxFailedAttempts: 5,
    lockoutDurationSec: 60,
    customRules: [
      {
        id: 'rule-pos-idle',
        name: 'Counter POS Fast Idle Lock',
        surface: 'SURF-POS',
        trigger: 'IDLE',
        thresholdSec: 60,
        action: 'LOCK_POS',
        enabled: true,
        notes: 'Protects shared counter register when clerk steps away to inspect rack stock.',
      },
      {
        id: 'rule-cash-drawer-close',
        name: 'Auto-Lock POS on Shift Drawer Close',
        surface: 'SURF-POS',
        trigger: 'CASH_CLOSE',
        action: 'LOCK_POS',
        enabled: true,
        notes: 'Requires next cashier PIN or manager password after shift reconciliation.',
      },
      {
        id: 'rule-pos-after-sale',
        name: 'Lock Shared Counter After Sale',
        surface: 'SURF-POS',
        trigger: 'SALE_COMPLETE',
        action: 'LOCK_POS',
        enabled: false,
        notes: 'Enable when multiple clerks share a single busy counter terminal.',
      },
      {
        id: 'rule-tab-hidden',
        name: 'Lock Desktop on Tab Minimize / Blur',
        surface: 'ALL',
        trigger: 'TAB_HIDDEN',
        thresholdSec: 15,
        action: 'LOCK_SCREEN',
        enabled: false,
        notes: 'Locks ERP window automatically if browser tab stays hidden beyond grace seconds.',
      },
    ],
  };
}

export function createInitialStaffAccounts(): StaffAccount[] {
  const now = '2026-11-13T08:00:00Z';
  return [
    {
      id: 'usr-ow-01',
      staffCode: 'OW-01',
      fullName: 'Haseeb Tariq',
      email: 'haseeb@haseebautos.pk',
      phone: '0300-6500100',
      role: 'OW',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Admin@123'),
      pinHash: hashSecret('1234'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-01-01T08:00:00Z',
    },
    {
      id: 'usr-mg-01',
      staffCode: 'MG-01',
      fullName: 'Kamran Raza',
      email: 'manager@haseebautos.pk',
      phone: '0301-7200101',
      role: 'MG',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Manager@123'),
      pinHash: hashSecret('2222'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-01-15T08:00:00Z',
    },
    {
      id: 'usr-ca-01',
      staffCode: 'STF-01',
      fullName: 'Bilal Ahmed',
      email: 'bilal@haseebautos.pk',
      phone: '0300-7112201',
      role: 'CA',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Cashier@123'),
      pinHash: hashSecret('1111'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-02-01T08:00:00Z',
    },
    {
      id: 'usr-sp-01',
      staffCode: 'STF-02',
      fullName: 'Tariq Mahmood',
      email: 'tariq@haseebautos.pk',
      phone: '0301-8890123',
      role: 'SP',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Field@123'),
      pinHash: hashSecret('3333'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-02-10T08:00:00Z',
    },
    {
      id: 'usr-wh-01',
      staffCode: 'STF-03',
      fullName: 'Imran Raza',
      email: 'imran@haseebautos.pk',
      phone: '0302-6641180',
      role: 'WH',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Warehouse@123'),
      pinHash: hashSecret('4444'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-02-14T08:00:00Z',
    },
    {
      id: 'usr-drv-01',
      staffCode: 'DRV-01',
      fullName: 'Asif Ali',
      email: 'driver@haseebautos.pk',
      phone: '0304-5521900',
      role: 'DRV',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Driver@123'),
      pinHash: hashSecret('5555'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-03-01T08:00:00Z',
    },
    {
      id: 'usr-ac-01',
      staffCode: 'AC-01',
      fullName: 'Salman Qureshi',
      email: 'accounts@haseebautos.pk',
      phone: '0321-6004412',
      role: 'AC',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Accounts@123'),
      pinHash: hashSecret('6666'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-03-10T08:00:00Z',
    },
    {
      id: 'usr-sup-01',
      staffCode: 'STF-04',
      fullName: 'Sana Ullah',
      email: 'sana@haseebautos.pk',
      phone: '0333-4410982',
      role: 'SUP',
      branchId: 'br-mc',
      status: 'ACTIVE',
      passwordHash: hashSecret('Support@123'),
      pinHash: hashSecret('7777'),
      hasPin: true,
      lastLoginAt: now,
      createdAt: '2026-04-01T08:00:00Z',
    },
  ];
}

export function createInitialTerminalSessions(accounts: StaffAccount[]): ActiveTerminalSession[] {
  const owner = accounts[0];
  const cashier = accounts[2];
  const fieldRep = accounts[3];
  return [
    {
      id: 'ses-pos-01',
      userId: cashier.id,
      userName: cashier.fullName,
      role: cashier.role,
      branchId: 'br-mc',
      deviceCode: 'DEV01-COUNTER',
      surface: 'SURF-POS',
      startedAt: '2026-11-13T08:30:00Z',
      lastActiveAt: '2026-11-13T10:14:00Z',
      locked: false,
    },
    {
      id: 'ses-field-02',
      userId: fieldRep.id,
      userName: fieldRep.fullName,
      role: fieldRep.role,
      branchId: 'br-mc',
      deviceCode: 'DEV02-VAN-TARIQ',
      surface: 'SURF-FIELD-SALES',
      startedAt: '2026-11-13T08:15:00Z',
      lastActiveAt: '2026-11-13T09:50:00Z',
      locked: false,
    },
    {
      id: 'ses-owner-hq',
      userId: owner.id,
      userName: owner.fullName,
      role: owner.role,
      branchId: 'br-mc',
      deviceCode: 'HQ-OFFICE-PC',
      surface: 'SURF-MAIN',
      startedAt: '2026-11-13T09:00:00Z',
      lastActiveAt: '2026-11-13T10:15:00Z',
      locked: false,
    },
  ];
}

export function isSurfaceCoveredByLockScope(surface: SurfaceId, scope: LockScope): boolean {
  if (surface === 'SURF-CUSTOMER') return false;
  if (scope === 'ALL_STAFF_SURFACES') return true;
  if (scope === 'POS_ONLY') return surface === 'SURF-POS';
  if (scope === 'MAIN_AND_POS') return surface === 'SURF-MAIN' || surface === 'SURF-POS';
  return true;
}

export function evaluateLockoutState(
  failedAttempts: number,
  lockedUntilIso?: string,
  nowMs: number = Date.now(),
): {isLockedOut: boolean; remainingSec: number; failedAttempts: number} {
  if (!lockedUntilIso) {
    return {isLockedOut: false, remainingSec: 0, failedAttempts};
  }
  const untilMs = new Date(lockedUntilIso).getTime();
  if (!Number.isFinite(untilMs) || untilMs <= nowMs) {
    return {isLockedOut: false, remainingSec: 0, failedAttempts: 0};
  }
  const remainingSec = Math.max(1, Math.ceil((untilMs - nowMs) / 1000));
  return {isLockedOut: true, remainingSec, failedAttempts};
}

export function registerFailedAttempt(
  currentFailedAttempts: number,
  policy: Pick<LockPolicyConfig, 'maxFailedAttempts' | 'lockoutDurationSec'>,
  nowMs: number = Date.now(),
): {failedAttempts: number; lockedUntilIso?: string; triggeredLockout: boolean} {
  const maxAttempts = Math.max(1, policy.maxFailedAttempts || 5);
  const lockoutSec = Math.max(5, policy.lockoutDurationSec || 60);
  const nextCount = currentFailedAttempts + 1;
  if (nextCount >= maxAttempts) {
    return {
      failedAttempts: nextCount,
      lockedUntilIso: new Date(nowMs + lockoutSec * 1000).toISOString(),
      triggeredLockout: true,
    };
  }
  return {
    failedAttempts: nextCount,
    triggeredLockout: false,
  };
}

export function evaluateAutoLockTrigger(params: {
  policy: LockPolicyConfig;
  surface: SurfaceId;
  idleSeconds: number;
  hiddenSeconds?: number;
  event?: 'NONE' | 'SALE_COMPLETE' | 'CASH_CLOSE' | 'TAB_HIDDEN' | 'OFFLINE_EXPIRED';
  currentHour?: number;
}): {
  shouldLock: boolean;
  reason?: string;
  scope: 'TERMINAL' | 'POS';
  matchedRuleId?: string;
} {
  const {policy, surface, idleSeconds, hiddenSeconds = 0, event = 'NONE', currentHour} = params;
  const scopeType: 'TERMINAL' | 'POS' = surface === 'SURF-POS' ? 'POS' : 'TERMINAL';

  if (surface === 'SURF-CUSTOMER') {
    return {shouldLock: false, scope: 'TERMINAL'};
  }

  if (!isSurfaceCoveredByLockScope(surface, policy.lockScope)) {
    return {shouldLock: false, scope: scopeType};
  }

  // Direct event rules
  if (event === 'CASH_CLOSE' && policy.lockOnDrawerClose && surface === 'SURF-POS') {
    return {
      shouldLock: true,
      reason: 'Cash drawer closed — POS locked by shift security rule',
      scope: 'POS',
      matchedRuleId: 'policy-cash-close',
    };
  }

  if (event === 'SALE_COMPLETE' && policy.lockAfterPosSale && surface === 'SURF-POS') {
    return {
      shouldLock: true,
      reason: 'Post-sale counter lock enabled — enter operator PIN for next bill',
      scope: 'POS',
      matchedRuleId: 'policy-post-sale',
    };
  }

  if (event === 'OFFLINE_EXPIRED' && policy.lockOnOfflineExpiry) {
    return {
      shouldLock: true,
      reason: 'Offline terminal lease expired — manager unlock required',
      scope: scopeType,
      matchedRuleId: 'policy-offline-expiry',
    };
  }

  // Evaluate enabled custom rules first
  for (const rule of policy.customRules) {
    if (!rule.enabled) continue;
    if (rule.surface !== 'ALL' && rule.surface !== surface) continue;

    if (rule.trigger === 'CASH_CLOSE' && event === 'CASH_CLOSE') {
      return {
        shouldLock: true,
        reason: `${rule.name} triggered`,
        scope: rule.action === 'LOCK_POS' ? 'POS' : scopeType,
        matchedRuleId: rule.id,
      };
    }

    if (rule.trigger === 'SALE_COMPLETE' && event === 'SALE_COMPLETE') {
      return {
        shouldLock: true,
        reason: `${rule.name} triggered`,
        scope: rule.action === 'LOCK_POS' ? 'POS' : scopeType,
        matchedRuleId: rule.id,
      };
    }

    if (rule.trigger === 'TAB_HIDDEN' && hiddenSeconds >= Math.max(1, rule.thresholdSec ?? policy.blurGraceSec)) {
      return {
        shouldLock: true,
        reason: `${rule.name} (${hiddenSeconds}s hidden)`,
        scope: rule.action === 'LOCK_POS' ? 'POS' : scopeType,
        matchedRuleId: rule.id,
      };
    }

    if (rule.trigger === 'IDLE' && rule.thresholdSec && rule.thresholdSec > 0 && idleSeconds >= rule.thresholdSec) {
      return {
        shouldLock: true,
        reason: `${rule.name} (${rule.thresholdSec}s idle)`,
        scope: rule.action === 'LOCK_POS' ? 'POS' : scopeType,
        matchedRuleId: rule.id,
      };
    }

    if (rule.trigger === 'NIGHT_CURFEW' && typeof currentHour === 'number') {
      const startH = rule.startHour ?? 22;
      const endH = rule.endHour ?? 6;
      const inCurfew =
        startH > endH
          ? currentHour >= startH || currentHour < endH
          : currentHour >= startH && currentHour < endH;
      if (inCurfew && idleSeconds >= (rule.thresholdSec ?? 30)) {
        return {
          shouldLock: true,
          reason: `${rule.name} (after-hours idle lock)`,
          scope: rule.action === 'LOCK_POS' ? 'POS' : scopeType,
          matchedRuleId: rule.id,
        };
      }
    }
  }

  // Standard policy tab-hidden rule
  if (policy.lockOnWindowBlur && hiddenSeconds >= Math.max(1, policy.blurGraceSec)) {
    return {
      shouldLock: true,
      reason: `Window inactive / minimized for ${policy.blurGraceSec}s`,
      scope: scopeType,
      matchedRuleId: 'policy-blur',
    };
  }

  // Dedicated POS idle timeout vs global idle timeout
  const effectiveIdleLimit =
    surface === 'SURF-POS' && policy.posIdleTimeoutSec > 0
      ? policy.posIdleTimeoutSec
      : policy.idleTimeoutSec;

  if (effectiveIdleLimit > 0 && idleSeconds >= effectiveIdleLimit) {
    return {
      shouldLock: true,
      reason:
        surface === 'SURF-POS'
          ? `POS idle timeout reached (${effectiveIdleLimit}s)`
          : `Screen idle timeout reached (${effectiveIdleLimit}s)`,
      scope: scopeType,
      matchedRuleId: surface === 'SURF-POS' ? 'policy-pos-idle' : 'policy-idle',
    };
  }

  return {shouldLock: false, scope: scopeType};
}

export function getEffectiveIdleLimitSec(policy: LockPolicyConfig, surface: SurfaceId): number {
  if (!isSurfaceCoveredByLockScope(surface, policy.lockScope)) return 0;

  const candidates: number[] = [];
  if (surface === 'SURF-POS' && policy.posIdleTimeoutSec > 0) {
    candidates.push(policy.posIdleTimeoutSec);
  } else if (policy.idleTimeoutSec > 0) {
    candidates.push(policy.idleTimeoutSec);
  }

  for (const rule of policy.customRules) {
    if (!rule.enabled || rule.trigger !== 'IDLE' || !rule.thresholdSec || rule.thresholdSec <= 0) continue;
    if (rule.surface === 'ALL' || rule.surface === surface) {
      candidates.push(rule.thresholdSec);
    }
  }

  if (candidates.length === 0) return 0;
  return Math.min(...candidates);
}

export function canUnlockWithMethod(
  role: UserRole,
  method: 'PIN' | 'PASSWORD',
  policy: LockPolicyConfig,
  surface: SurfaceId,
): {allowed: boolean; reason?: string} {
  if (method === 'PASSWORD') {
    return {allowed: true};
  }
  if (policy.unlockMethod === 'PASSWORD_ONLY') {
    return {allowed: false, reason: 'Security policy requires full password to unlock.'};
  }
  if (policy.unlockMethod === 'PIN_FOR_POS_PASSWORD_FOR_ADMIN') {
    if (surface === 'SURF-POS') return {allowed: true};
    if (role === 'OW' || role === 'MG' || role === 'AC') {
      return {
        allowed: false,
        reason: 'Policy requires full password to unlock Main ERP for Owner/Manager/Accountant.',
      };
    }
  }
  return {allowed: true};
}

export interface LiveValidationFeedback {
  status: 'empty' | 'valid' | 'invalid' | 'weak';
  message: string;
  formatted?: string;
}

export function normalizePhoneDigits(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length === 12) {
    return `0${digits.slice(2)}`;
  }
  if (digits.startsWith('0092') && digits.length === 14) {
    return `0${digits.slice(4)}`;
  }
  return digits;
}

export function formatPakistanMobile(raw: string): string {
  const hasPlus92 = raw.trim().startsWith('+92');
  const digits = raw.replace(/\D/g, '');
  if (hasPlus92) {
    const body = digits.startsWith('92') ? digits.slice(2, 12) : digits.slice(0, 10);
    if (body.length <= 3) return `+92 ${body}`.trim();
    return `+92 ${body.slice(0, 3)}-${body.slice(3, 10)}`;
  }
  const capped = digits.slice(0, 11);
  if (capped.length <= 4) return capped;
  return `${capped.slice(0, 4)}-${capped.slice(4, 11)}`;
}

export function formatCnicOptional(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 13);
  if (digits.length <= 5) return digits;
  if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12, 13)}`;
}

export function validateFullNameLive(raw: string): LiveValidationFeedback {
  const val = raw.trim();
  if (!val) {
    return {status: 'empty', message: 'Enter employee legal or display name (min 2 letters).'};
  }
  if (/\d/.test(val)) {
    return {status: 'invalid', message: 'Full name cannot contain numbers.'};
  }
  if (val.length < 2) {
    return {status: 'invalid', message: 'Full name must be at least 2 characters.'};
  }
  if (!/^[A-Za-z.\s'-]+$/.test(val)) {
    return {status: 'invalid', message: 'Use standard letters, spaces, dots, or hyphens only.'};
  }
  return {status: 'valid', message: 'Valid operator name'};
}

export function validateEmailLive(raw: string): LiveValidationFeedback {
  const val = raw.trim();
  if (!val) {
    return {status: 'empty', message: 'Format: name@company.pk (used for OTP & alerts).'};
  }
  if (/\s/.test(val)) {
    return {status: 'invalid', message: 'Email cannot contain spaces.'};
  }
  if (!val.includes('@')) {
    return {status: 'invalid', message: "Missing '@' symbol (e.g. usman@haseebautos.pk)."};
  }
  const parts = val.split('@');
  if (parts.length > 2) {
    return {status: 'invalid', message: "Email can only contain one '@' symbol."};
  }
  const [localPart, domainPart] = parts;
  if (!localPart || localPart.length < 2) {
    return {status: 'invalid', message: "Enter a valid username before '@'."};
  }
  if (!domainPart) {
    return {status: 'invalid', message: "Missing domain after '@' (e.g. haseebautos.pk)."};
  }
  if (!domainPart.includes('.')) {
    return {status: 'invalid', message: "Domain is missing a dot extension like '.pk' or '.com'."};
  }
  const domainSegments = domainPart.split('.');
  const tld = domainSegments[domainSegments.length - 1] ?? '';
  if (domainSegments.some((seg) => seg.length === 0) || tld.length < 2) {
    return {status: 'invalid', message: 'Enter a complete domain extension (at least 2 letters after dot).'};
  }
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val)) {
    return {status: 'invalid', message: 'Contains unsupported email characters.'};
  }
  return {status: 'valid', message: 'Valid corporate email format'};
}

export function validateMobileLive(raw: string): LiveValidationFeedback & {normalized: string} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      status: 'empty',
      normalized: '',
      message: 'Digits only: 03XX-XXXXXXX (11 digits) or +92 3XX-XXXXXXX.',
    };
  }
  if (/[a-zA-Z]/.test(trimmed)) {
    return {
      status: 'invalid',
      normalized: normalizePhoneDigits(trimmed),
      message: 'Letters are not allowed — enter numeric mobile digits only.',
    };
  }
  if (/[^0-9+\-\s()]/.test(trimmed)) {
    return {
      status: 'invalid',
      normalized: normalizePhoneDigits(trimmed),
      message: 'Unsupported characters — use digits only (0300-1234567).',
    };
  }
  const normalized = normalizePhoneDigits(trimmed);
  if (normalized.length < 11) {
    return {
      status: 'invalid',
      normalized,
      message: `Incomplete mobile number (${normalized.length}/11 digits required).`,
    };
  }
  if (normalized.length > 11 || !/^03\d{9}$/.test(normalized)) {
    return {
      status: 'invalid',
      normalized,
      message: 'Must be an 11-digit Pakistani mobile starting with 03 (e.g. 0300-1234567).',
    };
  }
  return {
    status: 'valid',
    normalized,
    formatted: formatPakistanMobile(normalized),
    message: `Verified 11-digit mobile (${formatPakistanMobile(normalized)})`,
  };
}

export function evaluatePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  checks: {
    minLen: boolean;
    hasUpperLower: boolean;
    hasNumber: boolean;
    hasSymbol: boolean;
  };
} {
  const checks = {
    minLen: password.length >= 6,
    hasUpperLower: /[a-z]/.test(password) && /[A-Z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSymbol: /[^A-Za-z0-9]/.test(password),
  };
  const passedCount = [checks.minLen, checks.hasUpperLower, checks.hasNumber, checks.hasSymbol].filter(Boolean).length;
  const score = (password.length === 0 ? 0 : Math.min(4, Math.max(1, passedCount))) as 0 | 1 | 2 | 3 | 4;
  const labels: Record<0 | 1 | 2 | 3 | 4, string> = {
    0: 'Not entered',
    1: 'Weak',
    2: 'Fair',
    3: 'Strong',
    4: 'Enterprise Strong',
  };
  return {score, label: labels[score], checks};
}

export function validatePinLive(pin: string): LiveValidationFeedback {
  const cleaned = pin.trim();
  if (!cleaned) {
    return {status: 'empty', message: '4–6 numeric digits for quick lock-screen unlock.'};
  }
  if (/\D/.test(cleaned)) {
    return {status: 'invalid', message: 'Terminal PIN must contain digits (0–9) only.'};
  }
  if (cleaned.length < 4 || cleaned.length > 6) {
    return {status: 'invalid', message: `Enter 4 to 6 digits (${cleaned.length}/4 min).`};
  }
  if (/^(\d)\1+$/.test(cleaned) || '0123456789'.includes(cleaned) || '9876543210'.includes(cleaned)) {
    return {status: 'weak', message: 'Valid format, but avoid repeating or sequential digits like 1234.'};
  }
  return {status: 'valid', message: `${cleaned.length}-digit Terminal PIN ready`};
}

export function validateCnicOptionalLive(raw: string): LiveValidationFeedback {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {status: 'empty', message: 'Optional: 13-digit CNIC (XXXXX-XXXXXXX-X).'};
  }
  const digits = trimmed.replace(/\D/g, '');
  if (/[a-zA-Z]/.test(trimmed)) {
    return {status: 'invalid', message: 'CNIC must contain digits only.'};
  }
  if (digits.length !== 13) {
    return {status: 'invalid', message: `Optional CNIC needs 13 digits when entered (${digits.length}/13).`};
  }
  return {
    status: 'valid',
    formatted: formatCnicOptional(digits),
    message: 'Valid 13-digit CNIC format',
  };
}

export function validateRegistrationInput(input: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword?: string;
  pin: string;
  role: UserRole;
  branchId: string;
  cnic?: string;
}): {valid: boolean; errors: Record<string, string>} {
  const errors: Record<string, string> = {};

  const nameRes = validateFullNameLive(input.fullName);
  if (nameRes.status !== 'valid') {
    errors.fullName = nameRes.message;
  }

  const emailRes = validateEmailLive(input.email);
  if (emailRes.status !== 'valid') {
    errors.email = emailRes.status === 'empty' ? 'Work email address is required.' : emailRes.message;
  }

  const phoneRes = validateMobileLive(input.phone);
  if (phoneRes.status !== 'valid') {
    errors.phone = phoneRes.status === 'empty' ? 'Mobile number is required.' : phoneRes.message;
  }

  if (!input.password || input.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (typeof input.confirmPassword === 'string' && input.confirmPassword !== input.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  const pinRes = validatePinLive(input.pin);
  if (pinRes.status === 'empty' || pinRes.status === 'invalid') {
    errors.pin = pinRes.status === 'empty' ? 'Terminal PIN must be 4 to 6 digits.' : pinRes.message;
  }

  if (!input.branchId) {
    errors.branchId = 'Select an assigned branch.';
  }
  if (input.role === 'CUS') {
    errors.role = 'External shopkeepers sign up via Shop Portal (/m/shop).';
  }

  if (input.cnic && input.cnic.trim()) {
    const cnicRes = validateCnicOptionalLive(input.cnic);
    if (cnicRes.status === 'invalid') {
      errors.cnic = cnicRes.message;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function generateTotpSecret(seedInput?: string): string {
  const source = seedInput || `${Date.now()}-${Math.random()}`;
  let hash = 2166136261;
  for (let i = 0; i < source.length; i += 1) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let out = '';
  let state = Math.abs(hash) + 0x9e3779b9;
  for (let i = 0; i < 16; i += 1) {
    state = Math.imul(state ^ (state >>> 15), 2246822519) >>> 0;
    out += BASE32_ALPHABET[state % BASE32_ALPHABET.length];
  }
  return out;
}

export function generateTotpCode(secret: string, nowMs: number = Date.now(), stepSec = 30): string {
  const counter = Math.floor(nowMs / 1000 / stepSec);
  const input = `${secret.toUpperCase()}:${counter}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b1;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 = (Math.imul(h2, 31) + ch + i) >>> 0;
  }
  const combined = ((h1 ^ h2) >>> 0) % 1000000;
  return String(combined).padStart(6, '0');
}

export function verifyTotpCode(
  secret: string | undefined,
  code: string,
  nowMs: number = Date.now(),
  windowSteps = 1,
  stepSec = 30,
): boolean {
  if (!secret) return false;
  const cleaned = code.replace(/\D/g, '');
  if (cleaned.length !== 6) return false;
  for (let offset = -windowSteps; offset <= windowSteps; offset += 1) {
    const candidate = generateTotpCode(secret, nowMs + offset * stepSec * 1000, stepSec);
    if (candidate === cleaned) return true;
  }
  return false;
}

export function buildSilentTelemetryRecord(meta: {
  eventType: SecurityTelemetryEvent['eventType'];
  userId?: string;
  userEmail: string;
  userName?: string;
  role?: UserRole;
  userAgent?: string;
  platform?: string;
  screenResolution?: string;
  timezone?: string;
  language?: string;
  deviceAlias?: string;
  outcome?: SecurityTelemetryEvent['outcome'];
}): SecurityTelemetryEvent {
  return {
    id: `tel-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    timestamp: new Date().toISOString(),
    eventType: meta.eventType,
    userId: meta.userId,
    userEmail: meta.userEmail.trim().toLowerCase(),
    userName: meta.userName,
    role: meta.role,
    userAgent: meta.userAgent ?? 'Unknown Client',
    platform: meta.platform ?? 'Web Browser',
    screenResolution: meta.screenResolution ?? '0x0',
    timezone: meta.timezone ?? 'UTC',
    language: meta.language ?? 'en',
    deviceAlias: meta.deviceAlias,
    outcome: meta.outcome ?? 'SUCCESS',
  };
}

export interface UserAppearanceOverride {
  fontPreset?: FontFamilyPreset;
  fontWeight?: FontWeightScale;
  density?: UiDensityMode;
  spacing?: LayoutSpacingMode;
}

export function resolveEffectiveAppearance(
  policy: AppearancePolicyConfig | undefined,
  activeRole: UserRole,
  userOverride?: UserAppearanceOverride | null,
): {
  fontPreset: FontFamilyPreset;
  fontWeight: FontWeightScale;
  density: UiDensityMode;
  spacing: LayoutSpacingMode;
  canUserOverride: boolean;
} {
  const fallback: AppearancePolicyConfig = policy ?? {
    defaultFontPreset: 'jetbrains_mix',
    defaultFontWeight: 'regular',
    defaultDensity: 'comfortable',
    defaultSpacing: 'normal',
    allowUserOverrides: true,
    overrideAllowedRoles: ['OW', 'MG', 'CA', 'SP', 'WH', 'DRV', 'AC', 'SUP'],
  };
  const canUserOverride =
    fallback.allowUserOverrides &&
    (activeRole === 'OW' || fallback.overrideAllowedRoles.includes(activeRole));
  return {
    fontPreset: (canUserOverride && userOverride?.fontPreset) || fallback.defaultFontPreset,
    fontWeight: (canUserOverride && userOverride?.fontWeight) || fallback.defaultFontWeight,
    density: (canUserOverride && userOverride?.density) || fallback.defaultDensity,
    spacing: (canUserOverride && userOverride?.spacing) || fallback.defaultSpacing,
    canUserOverride,
  };
}


