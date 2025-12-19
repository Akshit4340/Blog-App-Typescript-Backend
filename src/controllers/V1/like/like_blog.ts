import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import Like from '@/models/like';

import type { Request, Response } from 'express';

const likeBlog = async (req: Request, res: Response) => {
  const { blogId } = req.params;
  const { userId } = req.body;
  try {
    const blog = await Blog.findById(blogId).select('likeCount').exec();
    if (!blog) {
      return res
        .status(404)
        .json({ code: 'Not Found', message: 'Blog not found' });
    }

    const existingLike = await Like.findOne({ blogId, userId }).lean().exec();
    if (existingLike) {
      return res.status(400).json({
        code: 'Bad Request',
        message: 'User has already liked this blog',
      });
    }
    await Like.create({ blogId, userId });
    blog.likeCount++;
    await blog.save();
    logger.info('Blog liked successfully', {
      blogId,
      userId,
      likes: blog.likeCount,
    });
    return res.status(200).json({
      message: 'Blog liked successfully',
      likeCount: blog.likeCount,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in like blog controller',
    });
    logger.error('Error in like blog controller:', error);
  }
};

export default likeBlog;
