import { Router } from 'express';

import authRoutes from '@/routes/V1/auth';
import userRoutes from '@/routes/V1/user';
import blogRoutes from '@/routes/V1/blog';
import likeRoutes from '@/routes/V1/like';
import commentRoutes from '@/routes/V1/comment';

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    message: 'API is running',
    status: 'ok',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);

router.use('/users', userRoutes);

router.use('/blogs', blogRoutes);

router.use('/likes', likeRoutes);

router.use('/comments', commentRoutes);

export default router;
