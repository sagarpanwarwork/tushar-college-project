import express from 'express';
import { protectRoute } from '../middleware/auth.js';
import Message from '../models/Message.js';
import { getReceiverSocketId, io } from '../socket/socket.js';

const router = express.Router();

router.get('/:id', protectRoute, async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const senderId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: senderId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: senderId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.log('Error in getMessages route: ', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/send/:id', protectRoute, async (req, res) => {
  try {
    const { message } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    const newMessage = new Message({
      senderId,
      receiverId,
      message,
    });

    await newMessage.save();

    // Socket.IO logic
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('newMessage', newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log('Error in sendMessage route: ', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
