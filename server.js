
import express from 'express';
import cors from 'cors';

import connectDB from './config/db.js';
import studentRoutes from './routes/studentRoutes.js';
import logger from './middleware/logger.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Home route
app.get('/', (req, res) => {
    res.send("Student Management API Working");
});

// Student routes
app.use('/students', studentRoutes);

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.log("Server Error:", error.message);
    }
};

startServer();
