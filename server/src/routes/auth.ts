import bcrypt from 'bcrypt';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { requireAuth, AuthRequest } from '../middleware/authMiddleware.js';
import { User } from '../models/User.js';
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';
import { Notification } from '../models/Notification.js';

const router = Router();

function signTokens(userId: string) {
  return {
    accessToken: jwt.sign({ userId }, process.env.JWT_SECRET ?? 'dev-secret', { expiresIn: '15m' }),
    refreshToken: jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret', { expiresIn: '7d' })
  };
}

router.post('/guest', async (req, res, next) => {
  try {
    const randomSuffix = Math.random().toString(36).substring(2, 9);
    const guestEmail = `guest-${randomSuffix}@flowspace.app`;
    const hashedPassword = await bcrypt.hash('guest-password', 10);
    const guestUser = await User.create({
      name: 'Guest Builder',
      email: guestEmail,
      password: hashedPassword,
      avatar: 'GB',
      xp: 180,
      completedToday: 0
    });

    const getOrCreateUser = async (name: string, email: string, avatar: string, xp: number) => {
      let u = await User.findOne({ email });
      if (!u) {
        const pass = await bcrypt.hash('default-secret', 10);
        u = await User.create({ name, email, password: pass, avatar, xp });
      }
      return u;
    };

    const priya = await getOrCreateUser('Priya', 'priya@flowspace.app', 'PR', 550);
    const maya = await getOrCreateUser('Maya', 'maya@flowspace.app', 'MA', 290);
    const harshith = await getOrCreateUser('Harshith', 'harshith@flowspace.app', 'HA', 850);

    const defaultColumns = [
      { id: 'todo', title: 'To Do', order: 0 },
      { id: 'progress', title: 'In Progress', order: 1 },
      { id: 'review', title: 'In Review', order: 2 },
      { id: 'done', title: 'Done', order: 3 }
    ];

    const project = await Project.create({
      name: 'Launch Studio',
      description: 'Product launch workspace with voice-created tasks.',
      owner: guestUser._id,
      color: '#F472B6',
      columns: defaultColumns,
      members: [
        { user: guestUser._id, role: 'owner' },
        { user: priya._id, role: 'editor' },
        { user: maya._id, role: 'editor' },
        { user: harshith._id, role: 'editor' }
      ]
    });

    const project2 = await Project.create({
      name: 'Growth Ops',
      description: 'Weekly campaigns, analytics, and experiments.',
      owner: guestUser._id,
      color: '#60A5FA',
      columns: defaultColumns,
      members: [
        { user: guestUser._id, role: 'owner' },
        { user: priya._id, role: 'editor' },
        { user: harshith._id, role: 'editor' }
      ]
    });

    const tasks = [
      {
        title: 'Wire voice parser response preview',
        description: 'Render structured fields after transcript parsing.',
        project: project._id,
        columnId: 'todo',
        assignee: priya._id,
        createdBy: guestUser._id,
        priority: 'high',
        vibe: 'vibing',
        dueDate: new Date(),
        tags: ['voice', 'ai'],
        order: 0,
        xp: 10
      },
      {
        title: 'Fix login refresh token rotation',
        description: 'Ensure refresh tokens rotate on every session renewal.',
        project: project._id,
        columnId: 'progress',
        assignee: harshith._id,
        createdBy: guestUser._id,
        priority: 'urgent',
        vibe: 'on-fire',
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        tags: ['auth'],
        order: 0,
        xp: 25
      },
      {
        title: 'Review dashboard XP level copy',
        description: 'Make level names feel motivating but focused.',
        project: project._id,
        columnId: 'review',
        assignee: maya._id,
        createdBy: guestUser._id,
        priority: 'medium',
        vibe: 'chill',
        dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        tags: ['ux'],
        order: 0,
        xp: 10
      },
      {
        title: 'Ship notification panel animation',
        description: 'Slide down from top-right with unread badges.',
        project: project._id,
        columnId: 'done',
        assignee: priya._id,
        createdBy: guestUser._id,
        priority: 'low',
        vibe: 'blocked',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        tags: ['realtime'],
        order: 0,
        xp: 10
      }
    ];

    await Task.insertMany(tasks);

    await Notification.create([
      { user: guestUser._id, type: 'mention', text: 'Priya mentioned you on FS-108', read: false },
      { user: guestUser._id, type: 'task_assigned', text: 'Task due in 24 hours: Voice parser', read: false }
    ]);

    res.json({
      user: { id: guestUser.id, name: guestUser.name, email: guestUser.email, avatar: guestUser.avatar, xp: guestUser.xp },
      ...signTokens(guestUser.id)
    });
  } catch (error) {
    next(error);
  }
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const avatar = name.slice(0, 2).toUpperCase();
    const user = await User.create({ name, email, password: hashed, avatar });
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar, xp: user.xp }, ...signTokens(user.id) });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar, xp: user.xp }, ...signTokens(user.id) });
  } catch (error) {
    next(error);
  }
});

router.post('/refresh', async (req, res) => {
  try {
    const payload = jwt.verify(req.body.refreshToken, process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret') as { userId: string };
    res.json(signTokens(payload.userId));
  } catch {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
});

router.get('/me', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    next(error);
  }
});

export default router;
