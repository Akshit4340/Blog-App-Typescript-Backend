import { JSDOM } from 'jsdom';
import DOMPurify from 'dompurify';

import { logger } from '@/lib/winston';

import Blog from '@/models/blog';

import type { Request, Response } from 'express';
import type { IBlog } from '@/models/blog';

type BlogData = Pick<IBlog, 'title' | 'content' | 'banner' | 'status'>;

const window = new JSDOM().window;
const purify = DOMPurify(window);

const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, content, banner, status } = req.body as BlogData;
    const userId = req.userId;

    const cleanContent = purify.sanitize(content);

    const newBlog = await Blog.create({
      title,
      content: cleanContent,
      banner,
      status,
      author: userId,
    });

    logger.info('new Blog has been created', newBlog);

    res.status(201).json({
      blog: newBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in creating blog controller',
    });
    logger.error('Error in creating blog controller:', error);
  }
};

export default createBlog;
