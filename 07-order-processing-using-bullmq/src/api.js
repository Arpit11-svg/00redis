import express from "express";
import {emailQueue} from "./queue.js";

const app = express();
app.use(express.json());

app.post("/welcome-email", async (req, res) => {
    const job = await emailQueue.add(
        "send-welcome-email",
        {
            to: req.body.to,
            name: req.body.name || "Learner"
        },
        {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 1000,
            },
        }
    );

    res.json({
        message: "Welcome email job has been added to the queue",
        jobId: (await job).id,
    });
});


app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running on port 3000");
});