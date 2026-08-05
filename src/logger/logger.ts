import chalk from 'chalk';
import { LoggerConfig, LogLevel } from './types';

/**
 * Production-ready logger with colored output, emojis, and configurable levels
 */
export class Logger {
  private config: Required<LoggerConfig>;
  private static instance: Logger;

  constructor(config: LoggerConfig = {}) {
    this.config = {
      enabled: config.enabled ?? true,
      level: config.level ?? 'info',
      timestamps: config.timestamps ?? true,
      emojis: config.emojis ?? true,
      production: config.production ?? false,
      prefix: config.prefix ?? 'HYPERDEV',
      colors: config.colors ?? true,
    };
  }

  /**
   * Get singleton instance
   */
  static getInstance(config?: LoggerConfig): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger(config);
    }
    return Logger.instance;
  }

  /**
   * Get emoji for log level
   */
  private getEmoji(level: LogLevel): string {
    const emojis = {
      info: 'ℹ️',
      success: '✅',
      warn: '⚠️',
      error: '❌',
      debug: '🔍',
    };
    return this.config.emojis ? emojis[level] : '';
  }

  /**
   * Get color function for log level
   */
  private getColor(level: LogLevel): (text: string) => string {
    const colors = {
      info: chalk.blue,
      success: chalk.green,
      warn: chalk.yellow,
      error: chalk.red,
      debug: chalk.magenta,
    };
    return this.config.colors ? colors[level] : (text: string) => text;
  }

  /**
   * Get level priority (higher = more important)
   */
  private getLevelPriority(level: LogLevel): number {
    const priorities = {
      debug: 0,
      info: 1,
      success: 2,
      warn: 3,
      error: 4,
      silent: 99,
    };
    return priorities[level] ?? 0;
  }

  /**
   * Check if a log level should be shown
   */
  private shouldLog(level: LogLevel): boolean {
    if (!this.config.enabled) return false;
    if (this.config.level === 'silent') return false;
    
    const currentPriority = this.getLevelPriority(this.config.level);
    const levelPriority = this.getLevelPriority(level);
    
    // In production, hide debug logs
    if (this.config.production && level === 'debug') {
      return false;
    }
    
    return levelPriority >= currentPriority;
  }

  /**
   * Format a log entry
   */
  private formatLog(level: LogLevel, message: string, data?: any): string {
    const emoji = this.getEmoji(level);
    const color = this.getColor(level);
    const timestamp = this.config.timestamps 
      ? `[${new Date().toISOString()}] `
      : '';
    const prefix = this.config.prefix ? `[${this.config.prefix}] ` : '';
    
    let formatted = `${timestamp}${prefix}${emoji} ${color(message)}`;
    
    if (data) {
      const dataStr = typeof data === 'object' 
        ? '\n' + JSON.stringify(data, null, 2)
        : ` ${data}`;
      formatted += chalk.gray(dataStr);
    }
    
    return formatted;
  }

  /**
   * Log a message
   */
  private log(level: LogLevel, message: string, data?: any): void {
    if (!this.shouldLog(level)) return;
    
    const formatted = this.formatLog(level, message, data);
    const logMethod = level === 'error' ? console.error : console.log;
    
    logMethod(formatted);
  }

  /**
   * Log info message
   */
  info(message: string, data?: any): void {
    this.log('info', message, data);
  }

  /**
   * Log success message
   */
  success(message: string, data?: any): void {
    this.log('success', message, data);
  }

  /**
   * Log warning message
   */
  warn(message: string, data?: any): void {
    this.log('warn', message, data);
  }

  /**
   * Log error message
   */
  error(message: string, data?: any): void {
    this.log('error', message, data);
  }

  /**
   * Log debug message
   */
  debug(message: string, data?: any): void {
    this.log('debug', message, data);
  }

  /**
   * Update logger configuration
   */
  configure(config: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get current configuration
   */
  getConfig(): Readonly<Required<LoggerConfig>> {
    return { ...this.config };
  }

  /**
   * Create a child logger with a context
   */
  child(context: string): Logger {
    const childLogger = new Logger({
      ...this.config,
      prefix: `${this.config.prefix}:${context}`,
    });
    return childLogger;
  }
}

// Export convenience functions
const defaultLogger = Logger.getInstance();

export const info = defaultLogger.info.bind(defaultLogger);
export const success = defaultLogger.success.bind(defaultLogger);
export const warn = defaultLogger.warn.bind(defaultLogger);
export const error = defaultLogger.error.bind(defaultLogger);
export const debug = defaultLogger.debug.bind(defaultLogger);
export const configure = defaultLogger.configure.bind(defaultLogger);
export const getConfig = defaultLogger.getConfig.bind(defaultLogger);
export const child = defaultLogger.child.bind(defaultLogger);