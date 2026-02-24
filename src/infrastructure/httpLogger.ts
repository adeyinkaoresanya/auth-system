import pinoHttp from "pino-http";
import { logger } from "./logger";

export const httpLogger = pinoHttp({
  logger,
  customLogLevel: (res, err) => {
  const statusCode = res?.statusCode ?? 0; // optional chaining + nullish coalescing
  if (statusCode >= 500 || err) return "error";
  if (statusCode >= 400) return "warn";
  return "info";
},
});