import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import channelRoutes from "./modules/channel/channel.route.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api", channelRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
