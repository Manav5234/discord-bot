import express from "express";
import { Client, GatewayIntentBits } from "discord.js";

const app = express();
const PORT = process.env.PORT || 3000;

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

app.get("/", (req, res) => {
    res.send("Discord URL Shortener is Running 🚀");
});

app.listen(PORT, () => {
    console.log(Express Server Running on http://localhost:);
});
