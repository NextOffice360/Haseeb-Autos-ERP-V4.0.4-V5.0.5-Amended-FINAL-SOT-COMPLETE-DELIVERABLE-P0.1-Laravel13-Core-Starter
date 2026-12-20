<?php

declare(strict_types=1);

namespace Modules\Platform\Models;

use App\Core\Tenancy\BelongsToTenant;
use Illuminate\Database\Eloquent\Model;

final class SettingValue extends Model
{
    use BelongsToTenant;

    protected $table = 'settings_values';

    protected $primaryKey = 'setting_value_id';

    protected $fillable = ['business_id', 'scope_level', 'scope_id', 'setting_key', 'value_json', 'version'];

    protected $casts = ['value_json' => 'array'];
}
