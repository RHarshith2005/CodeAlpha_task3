import { Router } from 'express';
import { AuthRequest, requireAuth } from '../middleware/authMiddleware.js';
import { Comment } from '../models/Comment.js';
import { Task } from '../models/Task.js';
import { Notification } from '../models/Notification.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const comments = await Comment.find({ task: req.query.taskId }).populate('author mentions', 'name avatar email');
    res.json(comments);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const comment = await Comment.create({ ...req.body, author: req.userId });
    const task = await Task.findById(comment.task);
    if (task) req.app.get('io')?.to(String(task.project)).emit('comment:added', { comment, taskId: comment.task });
    if (req.body.mentions?.length) {
      const mentionNotifs = req.body.mentions.map((userId: string) => ({
        user: userId, type: 'mention', text: `You were mentioned in a comment`, entityId: comment.task
      }));
      await Notification.insertMany(mentionNotifs);
    }
    res.status(201).json(comment);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
