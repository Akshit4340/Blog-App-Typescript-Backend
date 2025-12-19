import { TokenExpiredError, JsonWebTokenError } from 'jsonwebtoken';
import { verifyAccessToken } from '@/lib/jwt';
import { logger } from '@/lib/winston';

import type { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer')) {
    res.status(401).json({
      code: 'UNAUTHORIZED',
      message: 'No token provided',
    });
    return;
  }

  try {
    const [_, token] = authHeader.split(' ');

    const jwtPayload = verifyAccessToken(token) as { userId: Types.ObjectId };

    req.userId = jwtPayload.userId;

    return next();
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      res.status(401).json({
        code: 'TOKEN_EXPIRED',
        message: 'Access token has expired',
      });
      return;
    }
    if (error instanceof JsonWebTokenError) {
      res.status(401).json({
        code: 'INVALID_TOKEN',
        message: 'Access token is invalid',
      });
      return;
    }
    res.status(500).json({
      code: 'Internal server error',
      message: 'Error in authentication middleware',
    });
    logger.error('Error in authentication middleware:', error);
  }
};

export default authenticate;
