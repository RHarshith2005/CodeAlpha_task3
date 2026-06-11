import { Router } from 'express';
import { AuthRequest, requireAuth } from '../middleware/authMiddleware.js';
import { Project } from '../models/Project.js';
import { User } from '../models/User.js';

const router = Router();
router.use(requireAuth);

const defaultColumns = [
  { id: 'todo', title: 'To Do', order: 0 },
  { id: 'progress', title: 'In Progress', order: 1 },
  { id: 'review', title: 'In Review', order: 2 },
  { id: 'done', title: 'Done', order: 3 }
];

async function checkMembership(projectId: string, userId: string, roles: string[]) {
  const project = await Project.findById(projectId);
  if (!project) return null;
  const member = project.members.find(m => String(m.user) === userId);
  if (!member || !roles.includes(member.role)) return null;
  return project;
}

router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const projects = await Project.find({ 'members.user': req.userId }).populate('members.user', 'name avatar email');
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const project = await Project.create({
      ...req.body,
      owner: req.userId,
      members: [{ user: req.userId, role: 'owner' }],
      columns: req.body.columns ?? defaultColumns
    });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate('members.user', 'name avatar email');
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', async (req: AuthRequest, res, next) => {
  try {
    const authorized = await checkMembership(String(req.params.id), req.userId!, ['owner', 'editor']);
    if (!authorized) return res.status(403).json({ message: 'Forbidden' });
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req: AuthRequest, res, next) => {
  try {
    const authorized = await checkMembership(String(req.params.id), req.userId!, ['owner']);
    if (!authorized) return res.status(403).json({ message: 'Forbidden' });
    await Project.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.post('/:id/invite', async (req: AuthRequest, res, next) => {
  try {
    const authorized = await checkMembership(String(req.params.id), req.userId!, ['owner', 'editor']);
    if (!authorized) return res.status(403).json({ message: 'Forbidden' });
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    const project = await Project.findByIdAndUpdate(req.params.id, { $addToSet: { members: { user: user.id, role: req.body.role ?? 'editor' } } }, { new: true });
    res.json(project);
  } catch (error) {
    next(error);
  }
});

export default router;
