import express from "express";
import cors from "cors";
import session from "express-session";
import dotenv from "dotenv";
import db from "./config/database.js";
import Route from "./routes/Route.js";
import fileUpload from "express-fileupload";
import path from "path";
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use((req, res, next) => {
    console.log(`Request: ${req.method} ${req.url} | Origin: ${req.headers.origin}`);
    next();
});


// Database Sync
(async () => {
    await db.sync({ alter: true });
})();

app.use(session({
    secret: process.env.SESS_SECRET || 'secretkey',
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: 'auto'
    }
}));

app.use(cors({
    credentials: true,
    origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

// View Engine Setup
app.set('view engine', 'ejs');
// Point to Frontend/views. Since index.js is in Backend/, we go up one level.
app.set('views', path.join(__dirname, '../Frontend/views'));

// Static Files
app.use(express.static(path.join(__dirname, '../Frontend/public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/images', express.static(path.join(__dirname, 'public/images')));

app.use(Route);

app.listen(process.env.APP_PORT || 5000, () => {
    console.log('Server up and running...');
});
