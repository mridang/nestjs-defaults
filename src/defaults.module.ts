/**
 * @file Root Nest module that wires the default services, controllers and interceptors.
 */
import { Global, MiddlewareConsumer, Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { DefaultController } from './app.controller.js';
import { NodeModule } from './services/core/core.module.js';
import { BetterLogger } from './logging/index.js';
import { RequestIdMiddleware } from './correlation.middleware.js';
import { createInsightsModule } from './services/insights.module.js';
import { createAssetsModule } from './services/assets.module.js';
import { CoreContinuationModule } from './services/clsstore.module.js';
import { SettingsModule } from './services/settings/settings.module.js';
import { EnvSecretsSource, SecretsSource } from './services/settings/source.js';
import { TimingModule } from './services/timing/index.js';
import { VersionModule } from './services/version/version.module.js';
import { CspReportsController } from './services/csp/csp.controller.js';
import { EdgeCacheInterceptor } from './services/edge/edge-cache.interceptor.js';

export interface DefaultsOptions {
  /**
   * Where configuration secrets come from. Defaults to {@link EnvSecretsSource}
   * (the process environment), which is correct for Cloudflare Workers and
   * local development; pass an {@link AwsSecretsManagerSource} to load from AWS.
   */
  secrets: SecretsSource;

  /**
   * Serve `public/` at `/static` via `@nestjs/serve-static`. Default true.
   * Set false on runtimes without a local filesystem (e.g. Cloudflare Workers,
   * where the Workers `assets` binding serves static files instead).
   */
  assets?: boolean | 'static';

  /**
   * Enable Sentry insights. Default true. Sentry self-disables when no
   * `SENTRY_DSN` is configured; the SDK for the active runtime is loaded only
   * when a DSN is present, so this rarely needs to be set false.
   */
  sentry?: true;

  /**
   * Paths (exact, no query) whose anonymous GET responses are kept in the
   * Workers Cache API, keyed by release. Default none. Requests carrying a
   * cookie or authorization header are never cached.
   */
  readonly cachedPaths?: readonly string[];
  tenant: string;
  logLevel?: string;
}

@Global()
@Module({})
export class DefaultsModule {
  static configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }

  register(options: DefaultsOptions) {
    const imports = [
      SettingsModule.register(options.secrets ?? new EnvSecretsSource()),
      NodeModule,
      TimingModule,
      VersionModule,
      CoreContinuationModule,
      createAssetsModule(options.assets ?? true),
      ...((options.sentry ?? true) ? [createInsightsModule()] : []),
    ];

    return {
      module: DefaultsModule,
      imports,
      controllers: [DefaultController, CspReportsController],
      providers: [
        BetterLogger,
        ...(options.cachedPaths?.length
          ? [
              {
                provide: APP_INTERCEPTOR,
                useValue: new EdgeCacheInterceptor(options.cachedPaths),
              },
            ]
          : []),
      ],
      exports: [],
    };
  }
}
