import express from 'express';
import {config} from 'dotenv'
import { sql } from './config/db.js';

const app = express();
config();

const PORT = process.env.PORT || 5001;


async function initDB(){
    try{
        await sql`CREATE TABLE IF NOT EXISTS transactions(
            id SERIAL PRIMARY KEY,
            user_id VARCHAR(255) NOT NULL,
            title VARCHAR(255) NOT NULL,
            amount DECIMAL(10, 2) NOT NULL,
            category VARCHAR(255) NOT NULL,
            created_at DATE NOT NULL DEFAULT CURRENT_DATE
        )`
        console.log('Database initialized');
    }catch(error){
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initDB().then(() => {
    app.listen(5001, () => {
        console.log('Server is running on port', PORT);
    });
});

app.get('/', (req, res) => {
    res.send('Hello World22');
});

