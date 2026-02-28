const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection URL
const uri = process.env.DATABASE_URL;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // ডাটাবেজ কানেক্ট করা
    // await client.connect(); // নতুন ভার্সনে এটি অনেক সময় ঐচ্ছিক কিন্তু থাকা ভালো
    const db = client.db("bdLiveDB");
    const channelsCollection = db.collection("channels");

    // ১. সব চ্যানেল পাওয়ার API (এটি আপনার ফ্রন্টএন্ডে ডেটা পাঠাবে)
    app.get("/channels", async (req, res) => {
      try {
        const result = await channelsCollection.find().toArray();
        res.status(200).send(result);
      } catch (error) {
        console.error("Error fetching channels:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    // ২. ক্যাটাগরি অনুযায়ী ফিল্টার করার API (ভবিষ্যতে ফিল্টারিং এর জন্য লাগবে)
    app.get("/channels/category/:categoryName", async (req, res) => {
      try {
        const category = req.params.categoryName;
        const query = { category: category };
        const result = await channelsCollection.find(query).toArray();
        res.status(200).send(result);
      } catch (error) {
        res.status(500).send({ message: "Error filtering channels" });
      }
    });

    // ৩. সিঙ্গল চ্যানেল ডাটা দেখার API (যদি চ্যানেলে ক্লিক করলে ডিটেইলস দেখাতে চান)
    app.get("/channel/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await channelsCollection.findOne(query);
        res.status(200).send(result);
      } catch (error) {
        res.status(404).send({ message: "Channel not found" });
      }
    });

    console.log("✅ MongoDB Connected & API Routes are Ready!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
  // নোট: run() ফাংশনে client.close() করবেন না, কারণ API সার্ভার সবসময় রানিং থাকতে হবে
}
run().catch(console.dir);

// রুট পাথ চেক
app.get("/", (req, res) => {
  res.send("🚀 BDLive API is Running Smoothly...");
});

// সার্ভার লিসেনিং
app.listen(port, () => {
  console.log(`📡 Server is live at http://localhost:${port}`);
});
