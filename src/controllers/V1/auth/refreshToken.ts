import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';

import { logger } from '@/lib/winston';

import Token from '@/models/token';
import { verifyRefreshToken, generateAccessToken } from '@/lib/jwt';

import type { Request, Response } from 'express';
import { Types } from 'mongoose';

const refreshToken = async (req: Request, res: Response): Promise<void> => {
  const refreshToken = req.cookies.refreshToken as string;

  try {
    const storedToken = await Token.exists({ token: refreshToken });

    if (!storedToken) {
      res.status(401).json({
        code: 'INVALID_TOKEN',
        message: 'Refresh token is invalid or has been revoked',
      });
      return;
    }

    const jwtPayload = verifyRefreshToken(refreshToken) as {
      userId: Types.ObjectId;
    };

    const accessToken = generateAccessToken(jwtPayload.userId);

    res.status(200).json({
      accessToken,
    });
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Refresh token has expired please login again',
      });
      return;
    }

    if (error instanceof JsonWebTokenError) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Invalid refresh token',
      });
      return;
    }

    res.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Error in refresh token controller',
      error: (error as Error).message,
    });
    logger.error('Error in refresh token controller:', error);
  }
};

export default refreshToken;
