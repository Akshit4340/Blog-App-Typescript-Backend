import express from 'express';
import { body, param } from 'express-validator';

import authenticate from '@/middlewares/authenticate';
import authorize from '@/middlewares/authorize';
import validationErrors from '@/middlewares/validationErrors';

import likeBlog from '@/controllers/V1/like/like_blog';
import unlikeBlog from '@/controllers/V1/like/unlike_blog';

const router = express.Router();

router.post(
  '/blog/:blogId',
  authenticate,
  authorize(['admin', 'user']),
  param('blogId')
    .notEmpty()
    .withMessage('blogId is required')
    .isMongoId()
    .withMessage('blogId must be a valid Mongo ID'),
  body('userId')
    .notEmpty()
    .withMessage('userId is required')
    .isMongoId()
    .withMessage('userId must be a valid Mongo ID'),
  validationErrors,
  likeBlog,
);

router.delete(
  '/blog/:blogId',
  authenticate,
  authorize(['admin', 'user']),
  param('blogId')
    .notEmpty()
    .withMessage('blogId is required')
    .isMongoId()
    .withMessage('blogId must be a valid Mongo ID'),
  body('userId')
    .notEmpty()
    .withMessage('userId is required')
    .isMongoId()
    .withMessage('userId must be a valid Mongo ID'),
  validationErrors,
  unlikeBlog,
);

export default router;
