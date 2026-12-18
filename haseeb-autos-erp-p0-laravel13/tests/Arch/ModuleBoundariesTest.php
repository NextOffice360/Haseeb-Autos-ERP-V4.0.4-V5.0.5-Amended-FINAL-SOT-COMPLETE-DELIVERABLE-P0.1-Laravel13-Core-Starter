<?php

declare(strict_types=1);

/**
 * Pest 4 Architecture Gate (AM-04, AM-19, AM-20, AM-59).
 * CI fails immediately if any architectural law is broken.
 */
arch('strict types enforced across entire app')
    ->expect('App')
    ->toUseStrictTypes();

arch('strict types enforced across all 15 canonical modules')
    ->expect('Modules')
    ->toUseStrictTypes();

arch('AM-46: MCP thin adapters NEVER import raw DB facade or Eloquent Models')
    ->expect('App\Mcp')
    ->not->toUse(['Illuminate\Support\Facades\DB', 'Illuminate\Database\Eloquent\Model']);

arch('AM-59 / D-39: Zero arbitrary code execution in AI and MCP layers')
    ->expect(['App\Mcp', 'Modules\AI'])
    ->not->toUse(['eval', 'exec', 'shell_exec', 'proc_open', 'passthru', 'system']);

arch('AM-52: Super Ghost namespace is never imported by standard tenant modules')
    ->expect('Modules')
    ->not->toUse('App\SuperGhost');
