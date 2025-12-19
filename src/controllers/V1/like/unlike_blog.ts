import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import Like from '@/models/like';

import type { Request, Response } from 'express';

const unlikeBlog = async (req: Request, res: Response) => {
  const { blogId } = req.params;
  const { userId } = req.body;
  try {
    const existingLike = await Like.findOne({ blogId, userId }).lean().exec();
    if (!existingLike) {
      return res.status(404).json({
        code: 'Not Found',
        message: 'User has not liked this blog yet',
      });
    }
    await Like.deleteOne({ _id: existingLike._id });

    const blog = await Blog.findById(blogId).select('likeCount').exec();
    if (!blog) {
      return res
        .status(404)
        .json({ code: 'Not Found', message: 'Blog not found' });
    }
    blog.likeCount--;
    await blog.save();
    logger.info('Blog unlike successfully', {
      blogId,
      userId,
      likes: blog.likeCount,
    });
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in unlike blog controller',
    });
    logger.error('Error in unlike blog controller:', error);
  }
};

export default unlikeBlog;
