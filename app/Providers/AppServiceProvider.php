<?php

declare(strict_types=1);

namespace App\Providers;

use App\Modules\Core\Support\Generators\ModuleConfigUpdater;
use App\Modules\Core\Support\Generators\ModuleGenerationTracker;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {

        $this->app->singleton(ModuleGenerationTracker::class, fn ($app) => new ModuleGenerationTracker(
            $app->make(Filesystem::class),
            $app->make(ModuleConfigUpdater::class)
        ));
    }

    public function boot(): void
    {

        Model::preventLazyLoading(! $this->app->isProduction());

        Model::preventSilentlyDiscardingAttributes(! $this->app->isProduction());

        Model::preventAccessingMissingAttributes(! $this->app->isProduction());

        // named limiter referenced by config/modules.php (throttle:api)
        RateLimiter::for('api', fn (Request $request) => Limit::perMinute(120)->by($request->user()?->id ?: $request->ip()));
    }
}
