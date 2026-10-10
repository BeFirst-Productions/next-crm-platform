import rateLimit from "express-rate-limit";
import { env, isDev } from "@/config/env";
import { TooManyRequestsError } from "@/common/errors/AppError";

const handler = () => {
  throw new TooManyRequestsError();
};

/** Applied globally to /api/* */
export const globalRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: isDev ? 100000 : env.RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
  handler,
});

/** Stricter limiter for /auth/login, /auth/register, /auth/refresh */
export const authRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: isDev ? 100000 : env.AUTH_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
  handler,
});
