import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Discord URL Shortener is Running 🚀");
});

app.listen(PORT, () => {
    console.log(Express Server Running on http://localhost:);
});
