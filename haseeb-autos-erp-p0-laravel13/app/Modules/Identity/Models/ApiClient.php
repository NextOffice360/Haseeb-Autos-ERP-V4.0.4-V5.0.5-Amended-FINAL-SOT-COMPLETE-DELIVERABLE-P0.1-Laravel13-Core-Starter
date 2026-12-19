<?php

declare(strict_types=1);

namespace Modules\Identity\Models;

use App\Core\Tenancy\BelongsToTenant;
use Illuminate\Database\Eloquent\Model;

final class ApiClient extends Model
{
    use BelongsToTenant;

    protected $table = 'api_clients';

    protected $primaryKey = 'client_id';

    protected $hidden = ['key_hash_sha256'];

    protected $casts = [
        'scopes_json' => 'array',
        'mcp_tool_whitelist' => 'array',
        'ip_allowlist_json' => 'array',
        'expires_at' => 'datetime',
        'revoked_at' => 'datetime',
    ];
}
