import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/db.js';
import { inngest, functions } from "./inngest/index.js"
import { serve } from 'inngest/express'
import { clerkMiddleware } from '@clerk/express'
import userRouter from './routes/userRouter.js';
import postRouter from './routes/postRouter.js';
 import storyRouter from './routes/storyRouter.js';
 import messageRouter from './routes/messageRouter.js';
const app = express();

app.use(express.json())
app.use(cors());
app.use(clerkMiddleware())

await connectDB();

app.get('/', (req, res) => res.send('Server is runnning '));
app.use("/api/inngest", serve({ client: inngest, functions }));
app.use('/api/user', userRouter)
////////post routerrrrr
app.use('/api/post', postRouter)
/////////////story roterrrrrrrrrr
 app.use('/api/story', storyRouter)
// ///////////message roterrr
 app.use('/api/message',messageRouter)
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server iS running on port ${PORT}`))
