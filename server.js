import express from "express";
import connectDB from "./config/db.js";

const app = express();


connectDB();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Backend running with Docker 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
