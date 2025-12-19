import express from 'express';

import { param, body, query } from 'express-validator';

import validationErrors from '@/middlewares/validationErrors';
import authenticate from '@/middlewares/authenticate';

import getCurrentUser from '@/controllers/V1/user/get_current_user';
import updateCurrentUser from '@/controllers/V1/user/update_current_user';

import User from '@/models/user';
import authorize from '@/middlewares/authorize';
import deleteCurrentUser from '@/controllers/V1/user/delete_current_user';
import getAllUsers from '@/controllers/V1/user/get_all_users';
import getUser from '@/controllers/V1/user/get_user';
import deleteUser from '@/controllers/V1/user/delete_user';

const router = express.Router();

router.get(
  '/current',
  authenticate,
  authorize(['admin', 'user']),
  getCurrentUser,
);

router.put(
  '/current',
  authenticate,
  authorize(['admin', 'user']),
  body('username')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('Username cannot exceed 20 characters')
    .custom(async (username) => {
      const existingUser = await User.exists({ username });
      if (existingUser) {
        throw Error('Username already in use');
      }
    }),
  body('email')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Email cannot exceed 50 characters')
    .isEmail()
    .withMessage('Invalid email address')
    .custom(async (email) => {
      const existingUser = await User.exists({ email });
      if (existingUser) {
        throw Error('Email already in use');
      }
    }),
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('firstname')
    .optional()
    .isLength({ min: 20 })
    .withMessage('First name must be at least 20 characters long'),
  body('lastname')
    .optional()
    .isLength({ min: 20 })
    .withMessage('Last name must be at least 20 characters long'),
  body(['facebook', 'x', 'linkedin', 'instagram', 'website', 'youtube'])
    .optional()
    .isLength({ max: 1000 })
    .withMessage('URL cannot exceed 1000 characters')
    .isURL()
    .withMessage('Invalid URL format'),
  validationErrors,
  updateCurrentUser,
);

router.delete(
  '/current',
  authenticate,
  authorize(['admin', 'user']),
  deleteCurrentUser,
);

router.get(
  '/',
  authenticate,
  authorize(['admin']),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be an integer between 1 and 50'),
  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Offset must be a non-negative integer'),
  validationErrors,
  getAllUsers,
);

router.get(
  '/:userId',
  authenticate,
  authorize(['admin']),
  param('userId')
    .notEmpty()
    .withMessage('User ID is required')
    .isMongoId()
    .withMessage('Invalid User ID'),
  validationErrors,
  getUser,
);

router.delete(
  '/:userId',
  authenticate,
  authorize(['admin']),
  param('userId')
    .notEmpty()
    .withMessage('User ID is required')
    .isMongoId()
    .withMessage('Invalid User ID'),
  validationErrors,
  deleteUser,
);

export default router;
