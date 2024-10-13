// db.js
import postgres from 'postgres'

process.loadEnvFile();

// 
const sql = postgres({
    host: 'localhost',                             // Postgres ip address[s] or domain name[s]
    port: 5432,                                    // Postgres server port[s]
    database: 'stats',                             // Name of database to connect to
    username: process.env.ENV_USERNAME,            // Username of database user
    password: process.env.ENV_PASSWORD,            // Password of database user
})

export default sql