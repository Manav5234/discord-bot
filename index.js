import express from "express";
import { Client, Events, GatewayIntentBits } from "discord.js";
import { nanoid } from "nanoid";

const app = express();
const PORT = process.env.PORT || 3000;

const urlMap = new Map();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once(Events.ClientReady, (readyClient) => {
    console.log(Logged in as );
});

client.on("messageCreate", async (msg) => {
    if (msg.author.bot) return;
    msg.reply({
        content: "Hi From Bot 👋",
    });
});

app.get("/", (req, res) => {
    res.send("Discord URL Shortener is Running 🚀");
});

app.listen(PORT, () => {
    console.log(Express Server Running on http://localhost:);
});
