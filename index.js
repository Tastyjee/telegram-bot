const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const TOKEN = "8616198753:AAHRge5Xj_ESufG7BPI3ojcy-Anbxchtefc";
const API = `https://api.telegram.org/bot${TOKEN}`;

app.post("/", async (req, res) => {
  const msg = req.body.message;

  if (!msg) return res.sendStatus(200);

  const chatId = msg.chat.id;
  const text = msg.text;

  let reply = "Type /start";

  if (text === "/start") {
    reply = "Welcome to FIXED SUREODDS GH ⚽🔥\n\nType:\nfree - Get free tips\nsubscribe - View VIP plans";
  }

  if (text === "free") {
    reply = "🔥 FREE TIP:\nOver 1.5 Goals ✅\n\nUpgrade to VIP for more winning odds!";
  }

  if (text === "subscribe") {
    reply = "💎 VIP PLANS:\n\n1 Month - ₵150\n2 Months - ₵200\n3 Months - ₵350\n\nPay via MoMo and send proof to admin.";
  }

  await axios.post(`${API}/sendMessage`, {
    chat_id: chatId,
    text: reply,
  });

  res.sendStatus(200);
});

app.listen(3000, () => console.log("Bot running"));