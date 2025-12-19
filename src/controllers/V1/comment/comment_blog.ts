import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';

import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import Comment from '@/models/comment';

import type { Request, Response } from 'express';
import type { IComment } from '@/models/comment';

const window = new JSDOM('').window;
const purify = DOMPurify(window);

type CommentData = Pick<IComment, 'content'>;

const commentBlog = async (req: Request, res: Response): Promise<void> => {
  const { content } = req.body as CommentData;
  const userId = req.userId;
  const { blogId } = req.params;
  try {
    const blog = await Blog.findById(blogId).select('_id commentCount').exec();
    if (!blog) {
      res.status(404).json({
        message: 'Blog not found',
      });
      return;
    }
    const cleanContent = purify.sanitize(content);
    const newComment = await Comment.create({
      blogId,
      userId,
      content: cleanContent,
    });
    logger.info('New comment has been created', newComment);

    blog.commentCount++;
    await blog.save();
    logger.info('Blog comment count updated', {
      blogId: blog._id,
      commentCount: blog.commentCount,
    });
    res.status(201).json({
      comment: newComment,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in creating comment controller',
    });
    logger.error('Error in creating comment controller:', error);
  }
};

export default commentBlog;
