import morgan from 'morgan';
import { logger } from '../../shared/logger';
import { Request, Response } from 'express';

morgan.token('client-ip', (req: Request) => {
  return (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString();
});

const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
};

const customFormat = (tokens: any, req: Request, res: Response) => {
  const method = tokens.method(req, res);
  const url = tokens.url(req, res);
  const status = tokens.status(req, res);
  const responseTime = tokens['response-time'](req, res);
  const ip = tokens['client-ip'](req, res);

  const statusNum = Number(status);
  let statusColor = colors.green;
  if (statusNum >= 400 && statusNum < 500) statusColor = colors.yellow;
  if (statusNum >= 500) statusColor = colors.red;

  // Formatting parts
  const methodStr = `${colors.bold}${colors.magenta}${method}${colors.reset}`;
  const urlStr = `${colors.cyan}${url}${colors.reset}`;
  const statusStr = `${statusColor}${colors.bold}${status}${colors.reset}`;
  const timeStr = `${colors.yellow}+${responseTime}ms${colors.reset}`;
  const ipStr = `${colors.dim}IP: ${ip}${colors.reset}`;

  // Clean, professional layout
  return `${methodStr} ${urlStr} ${statusStr} ${timeStr} ${colors.dim}|${colors.reset} ${ipStr}`;
};

export const requestLogger = morgan(customFormat, {
  stream: {
    write: (message: string) => {
      // Remove any ANSI codes before sending to Winston if we want pure logs, 
      // but Winston console transport will handle ANSI codes perfectly for display.
      // We strip the trailing newline added by Morgan.
      logger.info(message.trim());
    },
  },
});
