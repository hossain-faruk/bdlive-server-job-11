import mongoose from "mongoose";

const ChannelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String },
  category: { type: String },
  url: { type: String, required: true },
  isLive: { type: Boolean, default: true },
});

export default mongoose.models.Channel ||
  mongoose.model("Channel", ChannelSchema);
