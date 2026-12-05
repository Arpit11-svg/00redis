import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const otpKey = (phone) => {
    return `otp:${phone}`;
};

app.post("/otp", async (req, res) => {
    const { phone } = req.body;

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await redis.set(otpKey(phone), otp, "EX", 300); // OTP expires in 5 minutes 60sec*5=300 seconds
    res.json({ message: "OTP sent successfully", otp: otp }); // In a real application, we would send the OTP via SMS
});

app.post("/otp/verify", async (req, res) => {
    const { phone, otp } = req.body;    
    const storedOtp = await redis.get(otpKey(phone));

    if(!storedOtp) {
        return res.status(400).json({ message: "OTP expired or not found" });
    }

    if(storedOtp !== otp) {
        return res.status(400).json({ message: "Invalid OTP" });
    }

    await redis.del(otpKey(phone)); // Remove the used OTP
    res.json({ message: "OTP verified successfully" });
});

app.get("/otp/:phone/ttl", async (req, res) => {
    const { phone } = req.params;
    const ttl = await redis.ttl(otpKey(phone));
    res.json({ phone, ttl });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});