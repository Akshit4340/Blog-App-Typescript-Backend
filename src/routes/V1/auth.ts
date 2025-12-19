import register from '@/controllers/V1/auth/register';
import login from '@/controllers/V1/auth/login';
import refreshToken from '@/controllers/V1/auth/refreshToken';
import logout from '@/controllers/V1/auth/logout';

import { Router } from 'express';
import { body, cookie } from 'express-validator';
import bcrypt from 'bcrypt';

import validationErrors from '@/middlewares/validationErrors';

import User from '@/models/user';
import authenticate from '@/middlewares/authenticate';

const router = Router();

router.post(
  '/register',
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isLength({ max: 50 })
    .withMessage('Email must be at most 50 characters long')
    .isEmail()
    .withMessage('Invalid email format')
    .custom(async (email) => {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('Email is already in use');
      }
    }),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  body('role')
    .optional()
    .isString()
    .withMessage('Role must be a string')
    .isIn(['user', 'admin'])
    .withMessage('Role must be either user or admin'),
  validationErrors,
  register,
);

router.post(
  '/login',
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isLength({ max: 50 })
    .withMessage('Email must be at most 50 characters long')
    .isEmail()
    .withMessage('Invalid email format')
    .custom(async (email, { req }) => {
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error('Email is already in use');
      }
    }),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .custom(async (password, { req }) => {
      const { email } = req.body;
      const user = await User.findOne({ email })
        .select('password')
        .lean()
        .exec();

      if (!user) {
        throw new Error('Email or password is incorrect');
      }

      const passMatch = await bcrypt.compare(password, user.password);
      if (!passMatch) {
        throw new Error('Email or password is incorrect');
      }
    }),
  validationErrors,
  login,
);

router.post(
  '/refresh-token',
  cookie('refreshToken')
    .notEmpty()
    .withMessage('Refresh token is required')
    .isJWT()
    .withMessage('Invalid refresh token format'),
  validationErrors,
  refreshToken,
);

router.post('/logout', authenticate, logout);

export default router;
