import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify } from 'jose';

@Injectable()
export class OAuth21JwksGuard implements CanActivate {
  private readonly jwks = createRemoteJWKSet(
    new URL(process.env.CORE_API_JWKS_URL ?? 'https://api.haseebautos.com/.well-known/jwks.json'),
  );
  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const hdr: string | undefined = req.headers['authorization'];
    if (!hdr?.startsWith('Bearer ')) throw new UnauthorizedException('Bearer token required.');
    try {
      const { payload } = await jwtVerify(hdr.slice(7), this.jwks, {
        audience: process.env.OAUTH_RESOURCE_AUDIENCE ?? 'https://api.haseebautos.com',
      });
      req.principal = { userId: Number(payload.sub), businessId: Number(payload['business_id']), scopes: (payload['scopes'] as string[]) ?? [] };
      return true;
    } catch {
      throw new UnauthorizedException('Invalid OAuth 2.1 token.');
    }
  }
}
