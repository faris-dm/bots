import { Telegraf } from "telegraf";
import axios from "axios";
import "dotenv/config";
const bot = new Telegraf("8682139835:AAGf7aFZEIOuDEMRdYevnOfJKZUXhvHJwso");

const apiKry = process.env.youtube;
const query = "mern";

const test = async () => {
  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&key=${apiKry}`;
    const response = await axios.get(url);
    const data = response.data.items[0].snippet.title;
    console.log(`RESPONSE  FROM THE YOUTUBE: ${data}`);
    console.log("✅ API is working perfectly!");
  } catch (error) {
    console.log(
      "❌ Error:",
      error.response ? error.response.data.error.message : error.message
    );
  }
};

test();

bot.start((item) => {
  const wellocmeMessage =
    "wellcome to Youtube bot  that enable you to browse youtube videos easlily";
  item.reply(wellocmeMessage);
});

bot.telegram.setMyCommands([
  { command: "short", description: "browse short videos" },
  { command: "videos", description: "Browes long videos" },
  { command: "search", description: "search videos using inputd" },
  { command: "profile", description: "user profile and infomation" },
  { command: "leave", description: "singout from this bot" },
]);

bot.command("short", (ctx) => {
  ctx.reply(" bro calm down it is in development");
});

bot.launch();
console.log(" the server is running in 2000");
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
