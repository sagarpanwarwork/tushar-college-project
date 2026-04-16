import express from 'express';
import { protectRoute } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.get('/', protectRoute, async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select('-password');
    res.status(200).json(filteredUsers);
  } catch (error) {
    console.error('Error in getUsersForSidebar: ', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
