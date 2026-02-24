export interface IEnvironmentConfig {
 
  // Database
  DB_HOST: string;
  DB_NAME: string;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_DIALECT: 'postgres';

  // Application
  PORT: string;
  APP_URL: string;
  LOG_LEVEL: string;
  NODE_ENV: 'development' | 'production' | 'test';

  // Security
  JWT_SECRET: string;


}

/**
 * Get environment variable with type safety
 */
export function getEnvVar(key: keyof IEnvironmentConfig, required?: true): string;
export function getEnvVar(key: keyof IEnvironmentConfig, required: false): string;
export function getEnvVar(key: string, defaultValue: string): string;

export function getEnvVar(key: string, requiredOrDefault?: boolean | string): string {
  const value = process.env[key];
  if (typeof requiredOrDefault === 'string') {
    return value || requiredOrDefault;
  }
  if (requiredOrDefault !== false && !value) {
    throw new Error(`Environment variable ${key} is required but not set`);
  }
  return value || '';
}

/**
 * Get environment variable as number
 */
export function getEnvVarAsNumber(key: keyof IEnvironmentConfig, defaultValue?: number): number {
  const value = process.env[key];
  if (!value) {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Environment variable ${key} is required but not set`);
  }
  const parsed = parseInt(value, 10);
  if (isNaN(parsed)) {
    throw new Error(`Environment variable ${key} must be a number`);
  }
  return parsed;
}

/**
 * Get environment variable as boolean
 */
export function getEnvVarAsBoolean(key: keyof IEnvironmentConfig, defaultValue = false): boolean {
  const value = process.env[key];
  if (!value) {
    return defaultValue;
  }
  return value.toLowerCase() === 'true' || value === '1';
}

/**
 * Check if running in development mode
 */
export function isDevelopment(): boolean {
  return process.env.NODE_ENV === 'development';
}

/**
 * Check if running in production mode
 */
export function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

/**
 * Check if running in test mode
 */
export function isTest(): boolean {
  return process.env.NODE_ENV === 'test';
}

