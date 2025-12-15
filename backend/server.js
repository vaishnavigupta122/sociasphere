import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/db.js';
import { inngest, functions } from "./inngest/index.js"
import { serve } from 'inngest/express'

const app = express();

app.use(express.json())
app.use(cors());

await connectDB();

app.get('/', (req, res) => res.send('Server is runnning '));
app.use("/api/inngest", serve({ client: inngest, functions }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server iS running on port ${PORT}`))
