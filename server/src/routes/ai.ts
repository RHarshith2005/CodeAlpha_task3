import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { Project } from '../models/Project.js';
import { decomposeTask, parseVoiceToTask } from '../services/claudeService.js';

const router = Router();
router.use(requireAuth);

router.post('/parse-voice', async (req, res, next) => {
  try {
    const project = await Project.findById(req.body.projectId).populate('members.user', 'name');
    const members = project?.members.map((member) => {
      const user = member.user as unknown as { name: string };
      return user.name;
    }) ?? [];
    const task = await parseVoiceToTask(req.body.transcript, members);
    res.json(task);
  } catch (error) {
    next(error);
  }
});

router.post('/decompose-task', async (req, res, next) => {
  try {
    const subtasks = await decomposeTask(req.body.taskTitle, req.body.description);
    res.json({ subtasks });
  } catch (error) {
    next(error);
  }
});

export default router;
