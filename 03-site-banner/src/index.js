import Redis from 'ioredis';
import express from 'express';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

const BANNER_KEY = "site_banner_key";

app.get("/redis", async (req, res) => {
    const reply = await redis.ping();
    res.json({redis: reply});
});


app.post("/redis/banner", async (req, res) => {
    await redis.set(BANNER_KEY, req.body.message);
    res.json({message: `Banner set with value ${req.body.message}`});
});

app.get("/redis/banner", async (req, res) => {
    const banner = await redis.get(BANNER_KEY);
    res.json({banner: banner || "No banner set"});
});

app.get("/redis/banner/exists", async (req, res) => {
    const exists = await redis.exists(BANNER_KEY);
    res.json({exists: Boolean(exists)});
});

app.delete("/redis/banner/delete", async (req, res) => {
    await redis.del(BANNER_KEY);
    res.json({message: "Banner deleted"});
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
