import type { Request, Response } from 'express';

import User from '@/models/user';
import Token from '@/models/token';

import { logger } from '@/lib/winston';
import { generateAccessToken, generateRefreshToken } from '@/lib/jwt';

import type { IUser } from '@/models/user';
import config from '@/config';

type UserData = Pick<IUser, 'email' | 'password'>;

const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body as UserData;

    const user = await User.findOne({ email }).lean().exec();

    if (!user) {
      res.status(404).json({
        code: 'USER_NOT_FOUND',
        message: 'User with this email does not exist',
      });
      return;
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    await Token.create({ token: refreshToken, userId: user._id });
    logger.info('Refresh token has been stored for the user ', {
      userId: user._id,
      token: refreshToken,
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });
    res.status(200).json({
      user,
      accessToken,
    });
    logger.info('User has been logged in successfully', user);
  } catch (error) {
    logger.error('Error in login controller:', error);
    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export default login;
