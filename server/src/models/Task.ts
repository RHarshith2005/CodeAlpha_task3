import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    columnId: { type: String, required: true },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    priority: { type: String, enum: ['urgent', 'high', 'medium', 'low'], default: 'medium' },
    vibe: { type: String, enum: ['on-fire', 'vibing', 'chill', 'blocked'], default: 'vibing' },
    dueDate: Date,
    tags: [String],
    order: { type: Number, default: 0 },
    xp: { type: Number, default: 10 },
    completedAt: Date
  },
  { timestamps: true }
);

export const Task = mongoose.model('Task', taskSchema);
