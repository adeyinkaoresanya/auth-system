import pino from "pino";
import { isProduction } from "../config";


export const logger = pino({
  level: process.env.LOG_LEVEL || "info",

  transport: isProduction()
    ? undefined
    : {
        target: require.resolve("pino-pretty"),
        options: {
          colorize: true,
          translateTime: "SYS:standard",
        },
      },

  base: {
    service: "auth-service",
  },

  timestamp: pino.stdTimeFunctions.isoTime,
});