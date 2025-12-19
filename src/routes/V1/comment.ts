import express from 'express';
import { body, param } from 'express-validator';

import authenticate from '@/middlewares/authenticate';
import authorize from '@/middlewares/authorize';
import validationErrors from '@/middlewares/validationErrors';

import commentBlog from '@/controllers/V1/comment/comment_blog';
import getCommentByBlog from '@/controllers/V1/comment/get_comment_id';
import deleteComment from '@/controllers/V1/comment/delete_comment';

const router = express.Router();

router.post(
  '/blog/:blogId',
  authenticate,
  authorize(['user', 'admin']),
  param('blogId')
    .notEmpty()
    .withMessage('blogId is required')
    .isMongoId()
    .withMessage('blogId must be a valid Mongo ID'),
  body('content').trim().notEmpty().withMessage('content is required'),
  validationErrors,
  commentBlog,
);

router.get(
  '/blog/:blogId',
  authenticate,
  authorize(['user', 'admin']),
  param('blogId')
    .notEmpty()
    .withMessage('blogId is required')
    .isMongoId()
    .withMessage('blogId must be a valid Mongo ID'),
  validationErrors,
  getCommentByBlog,
);

router.delete(
  '/:commentId',
  authenticate,
  authorize(['admin', 'user']),
  param('commentId')
    .notEmpty()
    .withMessage('commentId is required')
    .isMongoId()
    .withMessage('commentId must be a valid Mongo ID'),
  validationErrors,
  deleteComment,
);
export default router;
