<?php

declare(strict_types=1);

namespace Modules\Identity\Models;

use App\Core\Tenancy\BelongsToTenant;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

final class User extends Authenticatable
{
    use BelongsToTenant;
    use HasApiTokens;

    protected $table = 'users';

    protected $primaryKey = 'user_id';

    protected $fillable = [
        'business_id', 'ulid', 'full_name', 'identifier', 'phone',
        'role_code', 'password_hash', 'preferred_locale', 'is_active', 'mfa_enabled',
    ];

    protected $hidden = ['password_hash'];

    public function getAuthPasswordName(): string
    {
        return 'password_hash';
    }
}
