import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import sendBulkSMS from "./sendBulkSMS.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.post("/api/send-sms", async (req, res) => {
  const { lga, alertType, message } = req.body;

  if (!lga || !message) {
    return res.status(400).json({ error: "Missing LGA or message" });
  }

  try {
    const result = await sendBulkSMS({ lga, alertType, message });
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: "Failed to send SMS" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
