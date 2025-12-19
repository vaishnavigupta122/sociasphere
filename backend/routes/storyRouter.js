import express from 'express'
import { protect } from '../middleware/auth.js'
import { upload } from '../configs/multer.js'
import { addUserStory, getStories } from '../controller/storyController.js'

const storyRouter = express.Router()

// secure order: protect → upload → controller
storyRouter.post('/create', protect, upload.single('media'), addUserStory)
storyRouter.get('/get', protect, getStories)

export default storyRouter
