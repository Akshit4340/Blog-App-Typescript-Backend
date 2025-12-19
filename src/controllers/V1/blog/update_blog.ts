import { JSDOM } from 'jsdom';
import DOMPurify from 'dompurify';

import { logger } from '@/lib/winston';

import Blog from '@/models/blog';
import User from '@/models/user';

import type { Request, Response } from 'express';
import type { IBlog } from '@/models/blog';

type BlogData = Partial<Pick<IBlog, 'title' | 'content' | 'banner' | 'status'>>;

const window = new JSDOM().window;
const purify = DOMPurify(window);

const updateBlog = async (req: Request, res: Response) => {
  try {
    const { title, content, banner, status } = req.body as BlogData;

    const userId = req.userId;
    const blogId = req.params.blogId;

    const user = await User.findById(userId).select('role').lean().exec();
    const blog = await Blog.findById(blogId).select('-__v').exec();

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
        message: 'You do not have permission to update this blog',
      });
      logger.warn('Unauthorized blog update attempt', { userId, blogId });
      return;
    }

    if (title) {
      blog.title = purify.sanitize(title);
    }
    if (content) {
      blog.content = purify.sanitize(content);
    }
    if (banner) {
      blog.banner = banner;
    }
    if (status) {
      blog.status = status;
    }
    await blog.save();
    logger.info('Blog updated successfully', { blog });

    res.status(200).json({
      message: 'Blog updated successfully',
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in updating blog controller',
    });
    logger.error('Error in updating blog controller:', error);
  }
};

export default updateBlog;
