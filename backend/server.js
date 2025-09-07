import express from 'express';
import {config} from 'dotenv'

const app = express();
config();

const PORT = process.env.PORT || 5001;
app.listen(5001, () => {
    console.log('Server is running on port', PORT);
});

app.get('/', (req, res) => {
    res.send('Hello World22');
});

