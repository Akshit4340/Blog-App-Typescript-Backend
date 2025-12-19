import { v2 as cloudinary } from 'cloudinary';

import { logger } from '@/lib/winston';

import type { Request, Response } from 'express';

import User from '@/models/user';
import Blog from '@/models/blog';

const deleteCurrentUser = async (req: Request, res: Response) => {
  const userId = req.userId;
  try {
    const blogs = await Blog.find({ author: userId })
      .select('banner.publicId')
      .lean()
      .exec();
    const publicIds = blogs.map(({ banner }) => banner.publicId);
    await cloudinary.api.delete_resources(publicIds);
    logger.info('Multiple banner images deleted from Cloudinary', {
      publicIds,
    });

    await Blog.deleteMany({ author: userId });
    logger.info('Multiple blogs deleted ', {
      userId,
      blogs,
    });

    await User.deleteOne({ _id: userId }).exec();
    logger.info(`User has been deleted successfully: ${userId}`);

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in getting all users controller',
    });
    logger.error('Error in getting all users controller:', error);
  }
};

export default deleteCurrentUser;
