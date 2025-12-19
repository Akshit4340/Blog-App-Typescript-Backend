import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import Comment from '@/models/comment';
import User from '@/models/user';

import type { Request, Response } from 'express';

const deleteComment = async (req: Request, res: Response): Promise<void> => {
  const { commentId } = req.params;
  const currentUserId = req.userId;
  try {
    const comment = await Comment.findById(commentId)
      .select('blogId userId')
      .lean()
      .exec();
    const user = await User.findById(currentUserId)
      .select('role')
      .lean()
      .exec();

    if (!comment) {
      res.status(404).json({
        message: 'Comment not found',
      });
      return;
    }
    const blog = await Blog.findById(comment.blogId)
      .select('_id commentCount')
      .exec();

    if (!blog) {
      res.status(404).json({
        code: 'BLOG_NOT_FOUND',
        message: 'Blog not found',
      });
      return;
    }
    if (comment.userId !== currentUserId && user?.role !== 'admin') {
      res.status(403).json({
        code: 'FORBIDDEN',
        message: 'You do not have permission to delete this comment',
      });

      logger.warn('Unauthorized comment delete attempt', {
        currentUserId,
        commentId,
      });
      return;
    }
    await Comment.findByIdAndDelete(commentId);
    logger.info('Comment deleted successfully', { commentId });
    blog.commentCount--;
    await blog.save();
    logger.info('Blog comment count updated', {
      blogId: blog._id,
      commentId,
    });
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in deleting comments controller',
    });
    logger.error('Error in deleting comments controller:', error);
  }
};

export default deleteComment;
