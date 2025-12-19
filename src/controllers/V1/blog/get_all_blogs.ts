import { logger } from '@/lib/winston';
import config from '@/config';

import type { Request, Response } from 'express';

interface QueryType {
  status?: 'draft' | 'published';
}

import User from '@/models/user';
import Blog from '@/models/blog';

const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const limit = parseInt(req.query.limit as string) || config.defaultResLimit;
    const offset =
      parseInt(req.query.offset as string) || config.defaultResOffset;

    const user = await User.findById(userId).select('role').lean().exec();

    const query: QueryType = {};

    if (user?.role === 'user') {
      query.status = 'published';
    }

    const total = await Blog.countDocuments(query);
    const blogs = await Blog.find(query)
      .select('-banner.publicId -__v')
      .populate('author', '-createdAt -updatedAt -__v')
      .limit(limit)
      .skip(offset)
      .sort({ createdAt: -1 })
      .lean()
      .exec();

    res.status(200).json({
      limit,
      offset,
      total,
      blogs,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in get all blogs controller',
    });
    logger.error('Error in get all blogs controller:', error);
  }
};

export default getAllBlogs;
