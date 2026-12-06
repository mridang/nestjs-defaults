/**
 * @file Applies the standard defaults to a Nest application: logging, filters, security and validation.
 */
import cookieParser from 'cookie-parser';
import helm from 'helmet';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

// eslint-disable-next-line e18e/ban-dependencies -- body-parser is the Express middleware this library mounts on the Nest app; milliparsec parses differently, so the swap is not a drop-in
import bodyParser from 'body-parser';
import { BetterLogger } from './logging/index.js';
import { CustomHttpExceptionFilter } from './services/errors/errors.filter.js';
import { createRateLimiter } from './services/edge/rate-limit.js';
import {
  CSP_REPORT_PATH,
  securityHeaders,
} from './services/headers/security-headers.js';
import { MAX_REPORT_BYTES } from './services/csp/csp.controller.js';
import type { RateLimitOptions } from './services/edge/rate-limit.js';
// eslint-disable-next-line e18e/ban-dependencies -- express is the Nest HTTP adapter this library targets and the import is type-only or supplies the middleware types; h3 does not provide these types, so the swap is not a drop-in
import type { NextFunction, Request, Response } from 'express';
import type { NestExpressApplication } from '@nestjs/platform-express';

/** Options for {@link configure}. */
export interface ConfigureOptions {
  /** Per-address rate limiting; on by default. Pass false to switch it off. */
  rateLimit?: false | RateLimitOptions;
}

/**
 * An Express-style middleware function `(req, res, next) => void`. Handlers that
 * omit `next` (e.g. The robots.txt responder) remain assignable to this.
 */
type ExpressMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => void;

/**
 * Minimal shape of an HTTP adapter that can wrap Express-style middleware so it
 * runs against an Express-shaped request/response. The Cloudflare Workers
 * adapter (`@mridang/nestjs-platform-cloudflare`) exposes this; the Express
 * adapter does not, since its native `app.use()` already speaks Express.
 */
interface ExpressMiddlewareAdapter {
  useExpressMiddleware(
    pathOrMiddleware: string | ExpressMiddleware,
    middleware?: ExpressMiddleware,
  ): void;
}

/**
 * Tells whether an HTTP adapter exposes the Workers adapter's `useExpressMiddleware`.
 * @param adapter - The HTTP adapter of the Nest application.
 * @returns True when the adapter has a `useExpressMiddleware` method.
 * @example
 * ```ts
 * isExpressMiddlewareAdapter(app.getHttpAdapter());
 * ```
 */
function isExpressMiddlewareAdapter(
  adapter: unknown,
): adapter is ExpressMiddlewareAdapter {
  return (
    typeof adapter === 'object' &&
    adapter !== null &&
    'useExpressMiddleware' in adapter &&
    typeof adapter.useExpressMiddleware === 'function'
  );
}

/**
 * Detects whether the application's HTTP adapter wraps Express middleware (the
 * Cloudflare Workers adapter) rather than running it natively (Express).
 * @param nestApp - The Nest application whose HTTP adapter is inspected.
 * @returns The adapter when it can wrap Express middleware, otherwise undefined.
 * @example
 * ```ts
 * const adapter = getExpressMiddlewareAdapter(app);
 * adapter?.useExpressMiddleware(mw);
 * ```
 */
function getExpressMiddlewareAdapter(
  nestApp: NestExpressApplication,
): ExpressMiddlewareAdapter | undefined {
  const adapter: unknown = nestApp.getHttpAdapter();
  return isExpressMiddlewareAdapter(adapter) ? adapter : undefined;
}

/**
 * Applies the standard defaults to a Nest application: logging, the exception
 * filter, rate limiting, the CSP report endpoint, security headers, cookies,
 * Helmet, CORS and request validation.
 * @param nestApp - The Nest application to configure.
 * @param options - Optional settings, such as switching rate limiting off.
 * @returns The same application, now configured.
 * @example
 * ```ts
 * const app = await NestFactory.create(AppModule);
 * configure(app, { rateLimit: false });
 * ```
 */
export default function configure(
  nestApp: NestExpressApplication,
  options: ConfigureOptions = {},
  token: string,
) {
  nestApp.useLogger(nestApp.get(BetterLogger));
  nestApp.useGlobalFilters(new CustomHttpExceptionFilter());

  // Express middleware (the robots.txt handler, the cold-start header, cookie
  // parsing and Helmet) must run with an Express-shaped request/response. The
  // Express adapter provides that through `nestApp.use(...)` directly, but the
  // Cloudflare Workers adapter runs `use(...)` middleware against native
  // Fetch-style objects, so Express middleware has to be routed through its
  // `useExpressMiddleware(...)` compatibility layer instead.
  const expressAdapter = getExpressMiddlewareAdapter(nestApp);
  const mountAt = (path: string, mw: ExpressMiddleware) =>
    expressAdapter
      ? expressAdapter.useExpressMiddleware(path, mw)
      : (nestApp.use as (path: string, mw: ExpressMiddleware) => void)(
          path,
          mw,
        );
  const mount = (mw: ExpressMiddleware) =>
    expressAdapter
      ? expressAdapter.useExpressMiddleware(mw)
      : (nestApp.use as (mw: ExpressMiddleware) => void)(mw);

  if (options.rateLimit !== false) {
    mount(createRateLimiter(options.rateLimit) as ExpressMiddleware);
  }
  if (!expressAdapter) {
    mountAt(
      CSP_REPORT_PATH,
      bodyParser.raw({
        type: ['application/csp-report', 'application/reports+json'],
        limit: MAX_REPORT_BYTES,
      }),
    );
  }
  mount(securityHeaders);
  mountAt('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain');
    res.send('User-agent: *\nDisallow: /');
  });
  mount(cookieParser());
  mount(
    helm({
      strictTransportSecurity: {
        maxAge: 63_072_000,
        includeSubDomains: true,
        preload: true,
      },
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      frameguard: { action: 'deny' },
      crossOriginResourcePolicy: { policy: 'same-site' },
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'frame-ancestors': ["'none'"],
          'report-uri': [CSP_REPORT_PATH],
          'report-to': ['csp-endpoint'],
          'script-src': [
            "'self'",
            'js.pusher.com',
            // Cloudflare Web Analytics' beacon, which Cloudflare adds to pages.
            'static.cloudflareinsights.com',
          ],
          'connect-src': [
            "'self'",
            'cloudflareinsights.com',
            '*.pusher.com',
            'ws.pusherapp.com',
            'wss://ws-mt1.pusher.com',
            '*.sentry.io',
          ],
          'worker-src': ["'self'", 'blob:'],
          'style-src': ["'self'", "'unsafe-inline'", 'fonts.googleapis.com'],
          'img-src': ["'self'", 'data:', 'avatars.githubusercontent.com'],
          'font-src': ["'self'", 'fonts.gstatic.com'],
          'form-action': ["'self'"],
        },
      },
    }),
  );
  nestApp.enableCors({
    credentials: true,
  });
  nestApp.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      exceptionFactory: (errors) => {
        const messages = errors.map((error) => ({
          property: error.property,
          constraints: error.constraints,
        }));
        return new BadRequestException(messages);
      },
    }),
  );

  return nestApp;
}
