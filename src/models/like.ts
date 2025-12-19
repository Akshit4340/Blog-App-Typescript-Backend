import mongoose from 'mongoose';

interface ILike {
  blogId?: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  commentId?: mongoose.Types.ObjectId;
}

const likeSchema = new mongoose.Schema<ILike>({
  blogId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  commentId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
});

export default mongoose.model<ILike>('Like', likeSchema);
