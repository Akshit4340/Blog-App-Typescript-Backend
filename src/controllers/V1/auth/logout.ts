import { logger } from '@/lib/winston';

import Token from '@/models/token';

import type { Request, Response } from 'express';

const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshToken = req.cookies.refreshToken as string;

    if (refreshToken) {
      await Token.deleteOne({ token: refreshToken });
    }

    logger.info('Refresh token has been deleted from database if it existed');

    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    res.sendStatus(204);

    logger.info('User has been logged out successfully');
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in logout controller',
    });
    logger.error('Error in logout controller:', error);
  }
};

export default logout;
