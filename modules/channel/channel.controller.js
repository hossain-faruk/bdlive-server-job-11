import Channel from "./channel.model.js";

export const getChannels = async (req, res) => {
  try {
    const channels = await Channel.find();
    res.status(200).json({ success: true, data: channels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
