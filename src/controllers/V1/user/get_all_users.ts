import { logger } from '@/lib/winston';
import config from '@/config';

import type { Request, Response } from 'express';

import User from '@/models/user';

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || config.defaultResLimit;
    const offset =
      parseInt(req.query.offset as string) || config.defaultResOffset;
    const total = await User.countDocuments();

    const users = await User.find()
      .select('-__v')
      .limit(limit)
      .skip(offset)
      .lean()
      .exec();

    res.status(200).json({
      limit,
      offset,
      total,
      users,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in get all users controller',
    });
    logger.error('Error in get all users controller:', error);
  }
};

export default getAllUsers;
