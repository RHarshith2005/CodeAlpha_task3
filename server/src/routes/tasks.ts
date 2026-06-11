import { Router } from 'express';
import { AuthRequest, requireAuth } from '../middleware/authMiddleware.js';
import { Task } from '../models/Task.js';
import { User } from '../models/User.js';
import { Notification } from '../models/Notification.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find({ project: req.query.projectId }).populate('assignee createdBy', 'name avatar email').sort({ order: 1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const task = await Task.create({ ...req.body, createdBy: req.userId });
    req.app.get('io')?.to(String(task.project)).emit('task:created', { task, projectId: task.project });
    if (task.assignee && String(task.assignee) !== req.userId) {
      await Notification.create({ user: task.assignee, type: 'task_assigned', text: `You were assigned: ${task.title}`, entityId: task._id });
    }
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignee createdBy', 'name avatar email');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', async (req: AuthRequest, res, next) => {
  try {
    const oldTask = await Task.findById(req.params.id);
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (task) {
      req.app.get('io')?.to(String(task.project)).emit('task:updated', { task, projectId: task.project });
      if (task.assignee && String(task.assignee) !== String(oldTask?.assignee) && String(task.assignee) !== req.userId) {
        await Notification.create({ user: task.assignee, type: 'task_assigned', text: `You were assigned: ${task.title}`, entityId: task._id });
      }
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (task) req.app.get('io')?.to(String(task.project)).emit('task:deleted', { taskId: task.id, projectId: task.project });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/complete', async (req: AuthRequest, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, { columnId: 'done', completedAt: new Date() }, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const xp = task.priority === 'urgent' ? 25 : 10;
    await User.findByIdAndUpdate(req.userId, { $inc: { xp, completedToday: 1 } });
    req.app.get('io')?.to(String(task.project)).emit('task:updated', { task, projectId: task.project });
    res.json({ task, xp });
  } catch (error) {
    next(error);
  }
});

export default router;
