import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.post("/notifications", async (req, res) => {
  const payload = {
    title: req.body.title,
    createdAt: new Date().toISOString()
  };

  try {
    const recievers = await publisher.publish('notifications', JSON.stringify(payload));
    res.status(200).json({ message: `Notification sent successfully to ${recievers} receivers` });

  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({ message: 'Failed to send notification' });
  }
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});