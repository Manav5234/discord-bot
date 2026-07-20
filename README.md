# Discord URL Shortener Bot

A Discord bot that creates short URLs directly from your chat. Built with **discord.js** and **Express**.

## 🚀 Features

| Command | Description |
|---------|-------------|
| create <url> | Shortens any URL and returns a short link |
| /ping | Slash command — replies with Pong! |

Short URLs are served via a built-in Express web server with automatic redirects.

## 📦 Setup

`ash
# Install dependencies
npm install

# Register slash commands
npm run register

# Start the bot
npm start
`

### Environment Variables

Create a .env file in the project root:

| Variable | Description |
|----------|-------------|
| TOKEN | Your Discord bot token |
| CLIENT_ID | Your bot application ID |
| PORT | (optional) Server port, defaults to 3000 |

## 🧪 Usage

In any Discord channel where the bot is present:

`
create https://github.com/Manav5234/discord-bot
`

The bot replies with a shortened URL like http://localhost:3000/abc12345. Visiting that link redirects to the original URL.

## 📁 Project Structure

`
discord-bot/
├── index.js       # Main entry — bot + web server
├── command.js     # Slash command registration
├── package.json
└── .env           # Your secrets (not committed)
`

## 📄 License

ISC

<!-- commit 2: remove robot emoji from title -->
