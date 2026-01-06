import express from 'express'
import { protect } from '../middleware/auth.js'
import { upload } from '../configs/multer.js'
import {
  getChatMessages,
  sendMessage,
  ssrController
} from '../controller/messageController.js'

const messageRouter = express.Router()

// SSE
messageRouter.get('/:userId', ssrController)

// Send message
messageRouter.post(
  '/send',
  protect,
  upload.single('image'),
  sendMessage
)

// Get chat messages
messageRouter.post('/get', protect, getChatMessages)

export default messageRouter
