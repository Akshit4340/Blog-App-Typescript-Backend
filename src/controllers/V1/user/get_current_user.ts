import { logger } from '@/lib/winston';

import type { Request, Response } from 'express';

import User from '@/models/user';

const getCurrentUser = async (req: Request, res: Response): Promise<void> => {
  const userId = req.userId;

  try {
    const user = await User.findById(userId).select('-__v').exec();
    if (!user) {
      res.status(404).json({
        code: 'USER_NOT_FOUND',
        message: 'User not found',
      });
      return;
    }
    res.status(200).json({
      code: 'SUCCESS',
      message: 'Current user retrieved successfully',
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in logout controller',
    });
    logger.error('Error in current user controller:', error);
  }
};

export default getCurrentUser;
