import express, {Request, Response} from 'express';
import cors from 'cors';
import { v1Router } from './routes/v1Router';

export const app = express();

app.use(express.json());
app.use(express.json({ limit: "256kb" }));
app.use(cors());


app.use('/v1', v1Router);
