import app from './app';
import { env } from './config';
import { connectDB } from './DB/connection';

async function bootstrap() {
  try {
    await connectDB();

    const server = app.listen(env.port, () => {
      console.log(`Server is running on port ${env.port}`);
    });

    process.on('unhandledRejection', (error) => {
      console.log('Unhandled Rejection is detected, shutting down...', error);
      if (server) {
        server.close(() => {
          process.exit(1);
        });
      } else {
        process.exit(1);
      }
    });

  } catch (err) {
    console.error('Failed to start server:', err);
  }
}

bootstrap();

process.on('uncaughtException', (error) => {
  console.log('Uncaught Exception is detected, shutting down...', error);
  process.exit(1);
});
