import express from 'express';
import multer from 'multer';
import { body, param, query } from 'express-validator';

import authenticate from '@/middlewares/authenticate';
import authorize from '@/middlewares/authorize';
import uploadBlogBanner from '@/middlewares/uploadBlogBanner';
import validationErrors from '@/middlewares/validationErrors';

import createBlog from '@/controllers/V1/blog/create_blog';
import getAllBlogs from '@/controllers/V1/blog/get_all_blogs';
import getBlogByUserId from '@/controllers/V1/blog/get_blog_user';
import getBlogBySlug from '@/controllers/V1/blog/get_blog_by_slug';
import updateBlog from '@/controllers/V1/blog/update_blog';
import deleteBlog from '@/controllers/V1/blog/delete_blog';

const upload = multer();

const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize(['admin']),
  upload.single('banner_image'),
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 180 })
    .withMessage('Title must be at most 180 characters long'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('status')
    .optional()
    .isIn(['draft', 'published'])
    .withMessage('Status must be either draft or published'),
  validationErrors,
  uploadBlogBanner('post'),
  createBlog,
);

router.get(
  '/',
  authenticate,
  authorize(['admin', 'user']),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be an integer between 1 and 50'),
  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Offset must be a non-negative integer'),
  validationErrors,
  getAllBlogs,
);

router.get(
  '/user/:userId',
  authenticate,
  authorize(['admin']),
  param('userId').isMongoId().withMessage('Invalid User ID'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be an integer between 1 and 50'),
  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Offset must be a non-negative integer'),
  validationErrors,
  getBlogByUserId,
);

router.get(
  '/:slug',
  authenticate,
  authorize(['admin', 'user']),
  param('slug').notEmpty().withMessage('slug is required'),
  validationErrors,
  getBlogBySlug,
);

router.put(
  '/:blogId',
  authenticate,
  authorize(['admin']),
  upload.single('banner_image'),
  body('title')
    .optional()
    .isLength({ max: 180 })
    .withMessage('Title must be at most 180 characters long'),
  body('content').optional(),
  body('status')
    .optional()
    .isIn(['draft', 'published'])
    .withMessage('Status must be either draft or published'),
  validationErrors,
  uploadBlogBanner('put'),
  updateBlog,
);

router.delete('/:blogId', authenticate, authorize(['admin']), deleteBlog);

export default router;
