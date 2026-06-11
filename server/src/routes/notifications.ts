import { Router } from 'express';
import { AuthRequest, requireAuth } from '../middleware/authMiddleware.js';
import { Notification } from '../models/Notification.js';

const router = Router();
router.use(requireAuth);

// GET / — fetch user's notifications (sorted by createdAt desc, limit 50)
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.userId }).sort({ createdAt: -1 }).limit(50);
    res.json(notifications);
  } catch (error) { next(error); }
});

// PATCH /:id/read — mark single notification as read
router.patch('/:id/read', async (req: AuthRequest, res, next) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { read: true },
      { new: true }
    );
    res.json(notification);
  } catch (error) { next(error); }
});

// PATCH /read-all — mark all user's notifications as read
router.patch('/read-all', async (req: AuthRequest, res, next) => {
  try {
    await Notification.updateMany({ user: req.userId, read: false }, { read: true });
    res.json({ success: true });
  } catch (error) { next(error); }
});

export default router;
