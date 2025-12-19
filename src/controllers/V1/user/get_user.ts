import { logger } from '@/lib/winston';

import type { Request, Response } from 'express';

import User from '@/models/user';

const getUser = async (req: Request, res: Response) => {
  const userId = req.params.userId;
  try {
    const user = await User.findById(userId).select('-__v').exec();

    if (!user) {
      res.status(404).json({
        code: 'USER_NOT_FOUND',
        message: 'User not found',
      });
      return;
    }
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in get user by id controller',
    });
    logger.error('Error in get user controller:', error);
  }
};

export default getUser;
