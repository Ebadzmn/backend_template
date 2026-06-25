import { createLogger, format, transports } from 'winston';
import path from 'path';

const { combine, timestamp, printf, colorize } = format;

const colors = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
};

const customFormat = printf(({ level, message, timestamp }) => {
  const date = new Date(timestamp as string);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  
  const timeStr = `${colors.dim}${day} ${month} ${year} ${hours}:${minutes}:${seconds}${colors.reset}`;

  return `[${timeStr}] ${level} ${colors.cyan}→${colors.reset} ${message}`;
});

const uncoloredFormat = printf(({ level, message, timestamp }) => {
  const date = new Date(timestamp as string);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  
  return `[${day} ${month} ${year} ${hours}:${minutes}:${seconds}] ${level.toUpperCase()} → ${message}`;
});

export const logger = createLogger({
  level: 'info',
  format: combine(
    colorize(),
    timestamp(),
    customFormat
  ),
  transports: [
    new transports.Console(),
    new transports.File({
      filename: path.join(process.cwd(), 'logs', 'success.log'),
      level: 'info',
      format: combine(timestamp(), format.uncolorize(), uncoloredFormat),
    }),
  ],
});

export const errorLogger = createLogger({
  level: 'error',
  format: combine(
    colorize(),
    timestamp(),
    customFormat
  ),
  transports: [
    new transports.Console(),
    new transports.File({
      filename: path.join(process.cwd(), 'logs', 'error.log'),
      level: 'error',
      format: combine(timestamp(), format.uncolorize(), uncoloredFormat),
    }),
  ],
});
