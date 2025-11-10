import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import open from "open"; // Add this line

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("CareLink backend running!");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
  open("http://localhost:5000"); // This opens the browser tab
});