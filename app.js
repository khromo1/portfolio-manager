require('dotenv').config();
const express = require('express');
const { verifyDatabaseConnection } = require('./config/db');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');
const notFoundMiddleware = require('./middleware/notFoundMiddleware');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(logger);

app.use('/api/profiles', profileRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

async function startServer() {
    try {
        const dbName = await verifyDatabaseConnection();
        console.log(`Connected to PostgreSQL database: ${dbName}`);

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to connect to PostgreSQL database. Server startup aborted.');
        process.exit(1);
    }
}

startServer();