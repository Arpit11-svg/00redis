import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/user/:id/json", async (req, res) => {
    await redis.set(`user:${req.params.id}`, JSON.stringify(req.body));
    res.json({ message: "User profile saved successfully in string format" });
});

app.get("/user/:id/json", async (req, res) => {
    const userProfile = await redis.get(`user:${req.params.id}`);
    if (!userProfile) {
        return res.status(404).json({ message: "User profile not found" });
    }
    res.json(userProfile? JSON.parse(userProfile) : null);
}
);

app.post("/user/:id/hash", async (req, res) => {
    await redis.hmset(`user:${req.params.id}`, req.body);
    res.json({ message: "User profile saved successfully in hash format" });
});

app.get("/user/:id/hash", async (req, res) => {
    const userProfile = await redis.hgetall(`user:${req.params.id}`);  
    res.json(userProfile? userProfile : null);
});

const PORT = process.env.PORT || 3000;  


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});