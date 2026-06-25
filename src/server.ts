import app from './app';
import { env } from './config';
import { connectDB } from './DB/connection';
import { logger, errorLogger } from './shared/logger';

async function bootstrap() {
  try {
    await connectDB();

    const server = app.listen(env.port, () => {
      logger.info(`Server is wonderfully running on port ${env.port}`);
    });

    process.on('unhandledRejection', (error) => {
      errorLogger.error('Unhandled Rejection is detected, shutting down...', error);
      if (server) {
        server.close(() => {
          process.exit(1);
        });
      } else {
        process.exit(1);
      }
    });

  } catch (err) {
    errorLogger.error('Failed to start server:', err);
  }
}

bootstrap();

process.on('uncaughtException', (error) => {
  errorLogger.error('Uncaught Exception is detected, shutting down...', error);
  process.exit(1);
});
