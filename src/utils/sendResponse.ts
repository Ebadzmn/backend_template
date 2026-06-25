import { Response } from 'express';
import { IApiResponse } from '../shared/response';

export const sendResponse = <T>(res: Response, data: IApiResponse<T>): void => {
  const responseData: IApiResponse<T> = {
    statusCode: data.statusCode,
    success: data.success,
    message: data.message || undefined,
    meta: data.meta || undefined,
    data: data.data || undefined,
  };

  res.status(data.statusCode).json(responseData);
};
