import {neon} from '@neondatabase/serverless'
import {config} from 'dotenv'
config();

// create a SQL connection
export const sql = neon(process.env.DATABASE_URL);