import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const QUEUE_KEY_NAME = "emailQueue";

app.post("/email", async (req, res) => {
    const job = {
        to: req.body.to,
        subject: req.body.subject,
        body: req.body.body
    };
    await redis.lpush(QUEUE_KEY_NAME, JSON.stringify(job));
    res.json({ message: "Email added to the queue" });
});

app.get("/email/process-one", async (req, res) => {
    const job = await redis.rpop(QUEUE_KEY_NAME); 
    res.json({message: "Email processed", job: job ? JSON.parse(job) : null });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running on port 3000");
});