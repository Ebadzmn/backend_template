import jwt, { Secret } from 'jsonwebtoken';

export const generateToken = (payload: any, secret: Secret, expiresIn: string): string => {
  return jwt.sign(payload, secret, { expiresIn: expiresIn as any });
};

export const verifyToken = (token: string, secret: Secret) => {
  return jwt.verify(token, secret);
};
