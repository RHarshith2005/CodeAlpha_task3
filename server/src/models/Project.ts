import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        role: { type: String, enum: ['owner', 'editor', 'viewer'], default: 'editor' }
      }
    ],
    columns: [
      {
        id: String,
        title: String,
        order: Number
      }
    ],
    color: { type: String, default: '#F472B6' }
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
