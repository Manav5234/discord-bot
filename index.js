import express from "express";
import { Client, Events, GatewayIntentBits } from "discord.js";
import dotenv from "dotenv";
import { nanoid } from "nanoid";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const urlMap = new Map();

// Express Routes
app.get("/", (req, res) => {
    res.send("Discord URL Shortener is Running 🚀");
});

app.get("/:id", (req, res) => {
    const originalUrl = urlMap.get(req.params.id);

    if (!originalUrl) {
        return res.status(404).send("Short URL Not Found");
    }

    res.redirect(originalUrl);
});

app.listen(PORT, () => {
    console.log(`Express Server Running on http://localhost:${PORT}`);
});

// Discord Bot
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once(Events.ClientReady, (readyClient) => {
    console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on("messageCreate", async (msg) => {
    if (msg.author.bot) return;

    if (msg.content.startsWith("create")) {
        const url = msg.content.split("create")[1].trim();

        if (!url) {
            return msg.reply("❌ Please provide a URL.");
        }

        const shortId = nanoid(8);
        urlMap.set(shortId, url);

        const shortUrl = `http://localhost:${PORT}/${shortId}`;

        return msg.reply({
            content: `✅ Short URL Created!\n${shortUrl}`,
        });
    }

    msg.reply({
        content: "Hi From Bot 👋",
    });
});

client.login(process.env.TOKEN);