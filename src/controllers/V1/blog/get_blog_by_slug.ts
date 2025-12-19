import { logger } from '@/lib/winston';

import type { Request, Response } from 'express';

import User from '@/models/user';
import Blog from '@/models/blog';

const getBlogBySlug = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const slug = req.params.slug;

    const user = await User.findById(userId).select('role').lean().exec();
    const blog = await Blog.findOne({ slug })
      .select('-banner.publicId -__v')
      .populate('author', '-createdAt -updatedAt -__v')
      .lean()
      .exec();

    if (!blog) {
      return res.status(404).json({
        code: 'NOT_FOUND',
        message: 'Blog not found',
      });
    }

    if (user?.role === 'user' && blog.status === 'draft') {
      res.status(403).json({
        code: 'FORBIDDEN',
        message: 'You do not have permission to access this blog',
      });
      logger.warn('A user tried to access a draft blog', {
        userId,
        blog,
      });
      return;
    }

    res.status(200).json({
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in get blog by slug controller',
    });
    logger.error('Error in get blog by slug controller:', error);
  }
};

export default getBlogBySlug;
