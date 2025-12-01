import express from 'express';
import { config } from 'dotenv';
import cors from 'cors';
import { ErrorHandlerMiddleWare } from './middlewares/error.mw';
import cookieParser from 'cookie-parser';
import { documentsRouter } from './routes/documents.routers';
config();
const app = express();

app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({extended:true}));

app.use(cors({origin:'',credentials:true}));
app.use("/api/v1/documents", documentsRouter);
app.use(ErrorHandlerMiddleWare);

export default app;