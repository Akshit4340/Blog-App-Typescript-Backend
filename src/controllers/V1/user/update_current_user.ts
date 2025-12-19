import { logger } from '@/lib/winston';

import type { Request, Response } from 'express';

import User from '@/models/user';

const updateCurrentUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = req.userId;

  const {
    username,
    email,
    password,
    firstName,
    lastName,
    facebook,
    x,
    linkedin,
    instagram,
    website,
    youtube,
  } = req.body;

  try {
    const user = await User.findById(userId).exec();
    if (!user) {
      res.status(404).json({
        code: 'USER_NOT_FOUND',
        message: 'User not found',
      });
      return;
    }

    if (username) user.username = username;
    if (email) user.email = email;
    if (password) user.password = password;
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (!user.socials) {
      user.socials = {};
    }
    if (facebook) user.socials.facebook = facebook;
    if (x) user.socials.x = x;
    if (linkedin) user.socials.linkedin = linkedin;
    if (instagram) user.socials.instagram = instagram;
    if (website) user.socials.website = website;
    if (youtube) user.socials.youtube = youtube;

    await user.save();
    res.status(200).json({
      message: 'User updated successfully',
      user,
    });

    logger.info('User updated successfully');
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: 'Error in update user controller',
    });
    logger.error('Error in update user controller:', error);
  }
};

export default updateCurrentUser;
