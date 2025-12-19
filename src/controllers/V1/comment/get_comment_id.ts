import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import Comment from '@/models/comment';

import type { Request, Response } from 'express';

const getCommentByBlog = async (req: Request, res: Response): Promise<void> => {
  const { blogId } = req.params;
  try {
    const blog = await Blog.findById(blogId).select('_id').lean().exec();
    if (!blog) {
      res.status(404).json({
        message: 'Blog not found',
      });
      return;
    }
    const allComments = await Comment.find({ blogId })
      .sort({ createdAt: -1 })
      .lean()
      .exec();

    res.status(200).json({
      comments: allComments,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in getting comments controller',
    });
    logger.error('Error in getting comments controller:', error);
  }
};

export default getCommentByBlog;
