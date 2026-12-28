const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.PGHOST,
    port: Number(process.env.PGPORT) || 5432,
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
});

async function verifyDatabaseConnection() {
    const result = await pool.query('SELECT current_database() AS db');
    const dbName = result.rows[0]?.db;

    if (dbName !== 'portfolio_db') {
        throw new Error(`Unexpected database connected: ${dbName || 'unknown'}`);
    }

    return dbName;
}

module.exports = {
    pool,
    verifyDatabaseConnection,
};