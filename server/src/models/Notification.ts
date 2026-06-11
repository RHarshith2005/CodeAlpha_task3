import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    text: { type: String, required: true },
    read: { type: Boolean, default: false },
    entityId: String
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
