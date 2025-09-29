import express from 'express';
import connectDB from "./src/DB/index.js";
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import employrouter from './src/Router/Employ.Route.js';
import jobrouter from './src/Router/Job.Route.js';
import rjobrouter from './src/Router/RJob.Router.js'
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const _dirname = dirname(__filename);

dotenv.config({ path: './env' });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.get('/', (req, res) => {
    res.send("Connection Stablish");
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Fixed here
app.use('/uploads', express.static(path.join(_dirname, 'uploads')));

app.use('/api/v1/employ', employrouter);
app.use('/api/v1/job', jobrouter);
app.use('/api/v1/rrjob', rjobrouter);

connectDB()
    .then(() => {
        app.listen(process.env.PORT || 3300, () => {
            console.log(`server is working ${process.env.PORT}`);
        });
    })
    .catch(() => {
        console.log('server is lost');
    });
