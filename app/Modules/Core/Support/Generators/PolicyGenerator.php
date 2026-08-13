<?php

declare(strict_types=1);

namespace App\Modules\Core\Support\Generators;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Str;

class PolicyGenerator
{
    public function __construct(protected Filesystem $files) {}

    /**
     * @param  string|null  $table  Table name used to build the `<table>.<action>`
     *                              permission strings. Defaults to the plural
     *                              snake_case form of the module name.
     */
    public function generate(string $moduleName, ?string $table = null): void
    {
        $className = $moduleName.'Policy';
        $path = app_path("Modules/{$moduleName}/Infrastructure/Policies/{$className}.php");
        $stubPath = base_path('stubs/module/Policies/ModelPolicy.stub');

        if (! $this->files->exists($stubPath)) {
            return;
        }

        $replacements = [
            '{{module}}' => $moduleName,
            '{{policy}}' => $className,
            '{{table}}' => $table ?? Str::plural(Str::snake($moduleName)),
        ];

        $content = $this->files->get($stubPath);
        $content = str_replace(array_keys($replacements), array_values($replacements), $content);

        $this->files->ensureDirectoryExists(dirname($path));
        $this->files->put($path, $content);
    }
}
