// src/helpers/loggerHelper.ts
import { logger } from "../infrastructure";

/**
 * Safely logs an info message
 * @param message The message to log
 * @param context Optional extra data to include
 */
export function logInfo(message: string, context?: Record<string, unknown>) {
  logger.info(context || {}, message);
}

/**
 * Safely logs a warning message
 * @param message The message to log
 * @param context Optional extra data to include
 */
export function logWarn(message: string, context?: Record<string, unknown>) {
  logger.warn(context || {}, message);
}

/**
 * Safely logs an error
 * @param error The error object (unknown type)
 * @param message Optional message to describe the error
 */
export function logError(error: unknown, message?: string) {
  let safeError;

  if (error instanceof Error) {
    safeError = {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  } else {
    safeError = error;
  }

  logger.error({ error: safeError }, message || "An error occurred");
}