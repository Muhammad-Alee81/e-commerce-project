import { ApiError } from "../utils/ApiError.js";
import { logger } from "../config/logger.config.js";
import { env } from "../config/env.config.js";

export const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (statusCode >= 500) {
    logger.error({ err }, "Unhandled error");
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 && env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
    details: err.details || undefined,
    stack: env.NODE_ENV === "development" ? err.stack : undefined,
  });
};
