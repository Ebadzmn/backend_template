import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import { rateLimiter } from './app/middlewares/rateLimiter.middleware';
import { requestLogger } from './app/middlewares/requestLogger.middleware';
import { globalErrorHandler } from './app/middlewares/error.middleware';
import { notFound } from './app/middlewares/notFound.middleware';
import { RoleRoutes } from './app/modules/role/role.route';

const app: Application = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(rateLimiter);
app.use(mongoSanitize());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression());

app.use(requestLogger);

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    uptime: process.uptime(),
    timestamp: new Date(),
    database: 'connected', 
  });
});

const apiRouter = express.Router();
apiRouter.use('/roles', RoleRoutes);
app.use('/api/v1', apiRouter);

app.use(notFound);
app.use(globalErrorHandler);

export default app;
