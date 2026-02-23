const { Client } = require('pg');
const connectionString = process.env.DATABASE_URL; // The environment variable for the database connection

const client = new Client({
    connectionString: connectionString,
});

client.connect();

module.exports = client;