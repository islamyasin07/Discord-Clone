import Channel from "../models/Channel.js";

export const getChannels = async (req, res) => {
  try {
    const channels = await Channel.find().sort({ createdAt: 1 });

    res.json(channels);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch channels",
      error: error.message,
    });
  }
};

export const createChannel = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Channel name is required" });
    }

    const existingChannel = await Channel.findOne({
      name: name.toLowerCase(),
    });

    if (existingChannel) {
      return res.status(400).json({ message: "Channel already exists" });
    }

    const channel = await Channel.create({
      name: name.toLowerCase(),
    });

    res.status(201).json(channel);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create channel",
      error: error.message,
    });
  }
};