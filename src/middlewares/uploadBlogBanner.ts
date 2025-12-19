import { logger } from '@/lib/winston';
import uploadToCloudinary from '@/lib/cloudinary';

import { UploadApiErrorResponse } from 'cloudinary';

import Blog from '@/models/blog';

import type { Request, Response, NextFunction } from 'express';

const MAX_SIZE_FILE = 2 * 1024 * 1024; // 2MB

const uploadBlogBanner = (method: 'post' | 'put') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (method === 'put' && !req.file) {
      next();
      return;
    }
    if (!req.file) {
      res.status(400).json({
        code: 'BANNER_IMAGE_REQUIRED',
        message: 'Banner image is required',
      });
      return;
    }
    if (req.file.size > MAX_SIZE_FILE) {
      res.status(413).json({
        code: 'BANNER_IMAGE_TOO_LARGE',
        message: 'Banner image size should not exceed 2MB',
      });
      return;
    }

    try {
      const { blogId } = req.params;
      const blog = await Blog.findById(blogId).select('banner.publicId').exec();
      const data = await uploadToCloudinary(
        req.file.buffer,
        blog?.banner.publicId.replace('blog-api/', ''),
      );
      if (!data) {
        res.status(500).json({
          code: 'CLOUDINARY_UPLOAD_FAILED',
          message: 'Failed to upload banner image',
        });
        logger.error('Cloudinary upload returned no data', {
          blogId,
          publicId: blog?.banner.publicId,
        });
        return;
      }

      const newBanner = {
        publicId: data.public_id,
        url: data.secure_url,
        width: data.width,
        height: data.height,
      };

      logger.info('Banner image uploaded to Cloudinary', {
        blogId,
        banner: newBanner,
      });
      req.body.banner = newBanner;
      next();
    } catch (error: UploadApiErrorResponse | any) {
      res.status(error.http_code).json({
        code: error.http_code < 500 ? 'ValidationError' : error.name,
        message: error.message,
      });
      logger.error('Error uploading banner image to Cloudinary:', error);
    }
  };
};

export default uploadBlogBanner;
