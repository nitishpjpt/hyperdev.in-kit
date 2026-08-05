/**
 * Logger configuration and types
 */

export type LogLevel = 'info' | 'success' | 'warn' | 'error' | 'debug';

export interface LoggerConfig {
  /** Enable/disable logging */
  enabled?: boolean;
  
  /** Log level filtering */
  level?: LogLevel | 'silent';
  
  /** Show timestamps in logs */
  timestamps?: boolean;
  
  /** Use emojis in logs */
  emojis?: boolean;
  
  /** Production mode (disables debug, simpler output) */
  production?: boolean;
  
  /** Custom prefix for all logs */
  prefix?: string;
  
  /** Enable colorful output */
  colors?: boolean;
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: Date;
  data?: any;
  context?: string;
}