import mongoose from 'mongoose';

export interface IComment {
  blogId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  content: string;
}

const commentSchema = new mongoose.Schema<IComment>({
  blogId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    maxLength: [1000, 'Content cannot exceed 1000 characters'],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
});

export default mongoose.model<IComment>('Comment', commentSchema);
