import Message from "../models/Message.js";

export const getMessagesByChannel = async (req, res) => {
  try {
    const { channelId } = req.params;

    const messages = await Message.find({ channel: channelId })
      .populate("sender", "username email")
      .populate("channel", "name")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch messages",
      error: error.message,
    });
  }
};

export const createMessage = async (req, res) => {
  try {
    const { content, channel } = req.body || {};

    if (!content || !channel) {
      return res.status(400).json({
        message: "Content and channel are required",
        receivedBody: req.body,
      });
    }

    const message = await Message.create({
      content,
      channel,
      sender: req.user._id,
    });

    const populatedMessage = await Message.findById(message._id)
      .populate("sender", "username email")
      .populate("channel", "name");

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create message",
      error: error.message,
    });
  }
};