import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../../errors/ApiError';
import { catchAsync } from '../../utils/catchAsync';
import { verifyToken } from '../../utils/jwtHelper';
import { env } from '../../config';
import { JwtPayload } from 'jsonwebtoken';

export const auth = () => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization;
    if (!token) {
      throw new ApiError(401, 'You are not authorized');
    }

    let verifiedUser: JwtPayload;
    try {
      verifiedUser = verifyToken(token, env.jwt.secret) as JwtPayload;
    } catch (error) {
      throw new ApiError(403, 'Invalid Token');
    }

    req.user = verifiedUser;
    next();
  });
};
