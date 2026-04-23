require('dotenv').config();
const { Pool } = require('pg');

const config = {
    user: process.env.PG_PRODUTO, // Puxa 'postgres' do seu .env
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT
};

const pool = new Pool(config);

pool.on('error', (err, curso) => {
    console.error("Erro inesperado no curso do Pool", err);
});

module.exports = pool;