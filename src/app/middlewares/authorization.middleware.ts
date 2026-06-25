import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../../errors/ApiError';
import { catchAsync } from '../../utils/catchAsync';

export const authorize = (...requiredRoles: string[]) => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.role) {
       throw new ApiError(401, 'User role not found');
    }

    if (requiredRoles.length && !requiredRoles.includes(req.user.role)) {
      throw new ApiError(403, 'Forbidden Access');
    }

    next();
  });
};
