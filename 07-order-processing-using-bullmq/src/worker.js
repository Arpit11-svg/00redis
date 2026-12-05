import {Worker} from 'bullmq';
import {connection} from './queue.js';

const emailWorker = new Worker(
    'emails', 
    async (job) => {
        console.log(`Processing email job with id: ${job.id} and  with name: ${job.name}  and data:`, job.data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log(`Email job with id: ${job.id} has been processed or completed successfully`);
    },
    {connection}
);

emailWorker.on("completed", (job) => {
    console.log(`Job with id: ${job.id} has been completed successfully`);
});

emailWorker.on("failed", (job, err) => {
    console.error(`Job with id: ${job.id} has failed with error: ${err.message}`);
});