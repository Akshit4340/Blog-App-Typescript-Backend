import { v2 as cloudinary } from 'cloudinary';

import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import User from '@/models/user';

import type { Request, Response } from 'express';

const deleteBlog = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const blogId = req.params.blogId;

    const user = await User.findById(userId).select('role').lean().exec();
    const blog = await Blog.findById(blogId)
      .select('author banner.publicId')
      .lean()
      .exec();

    if (!blog) {
      res.status(404).json({
        code: 'BLOG_NOT_FOUND',
        message: 'Blog not found',
      });
      return;
    }
    if (blog.author !== userId && user?.role !== 'admin') {
      res.status(403).json({
        code: 'FORBIDDEN',
        message: 'You do not have permission to delete this blog',
      });
      logger.warn('Unauthorized blog delete attempt', { userId, blogId });
      return;
    }
    await cloudinary.uploader.destroy(blog.banner.publicId);
    logger.info('Banner image deleted from Cloudinary', {
      blogId,
      publicId: blog.banner.publicId,
    });
    await Blog.findByIdAndDelete(blogId);
    logger.info('Blog deleted successfully', { blogId });

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in deleting blog controller',
    });
    logger.error('Error in deleting blog controller:', error);
  }
};

export default deleteBlog;
