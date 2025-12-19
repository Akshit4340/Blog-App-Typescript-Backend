import { logger } from '@/lib/winston';

import type { Request, Response, NextFunction } from 'express';

import User from '@/models/user';

export type AuthRole = 'admin' | 'user';

const authorize = (roles: AuthRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.userId;

    try {
      const user = await User.findById(userId).select('role').exec();

      if (!user) {
        res.status(404).json({
          code: 'USER_NOT_FOUND',
          message: 'User not found',
        });
        return;
      }

      if (!roles.includes(user.role)) {
        res.status(403).json({
          code: 'FORBIDDEN',
          message: 'You do not have permission to access this resource',
        });
        return;
      }

      return next();
    } catch (error) {
      res.status(500).json({
        message: 'Internal server error',
        error: 'Error in authorization middleware',
      });
      logger.error('Error in authorization middleware:', error);
    }
  };
};

export default authorize;
