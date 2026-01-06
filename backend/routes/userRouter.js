import express from 'express'
import { getUserData,updateUserData,discoverUsers,followUsers,unfollowUsers, sendConnectionRequest, acceptConnectionRequest, getUserConnections, getUserProfiles,} from '../controller/userController.js'
import { protect } from '../middleware/auth.js'
import { upload } from '../configs/multer.js'
import { getUserRecentMessages } from '../controller/messageController.js'

const userRouter = express.Router()

userRouter.get('/data',protect, getUserData)

userRouter.post('/update', upload.fields([
    { name: 'profile', maxCount: 1 },
    { name: 'cover', maxCount: 1 }
]),
    protect, updateUserData
)
userRouter.post('/discover',protect,discoverUsers)
///usercard
userRouter.post('/follow',protect,followUsers)
userRouter.post('/connect',protect,sendConnectionRequest)
///c=slice
userRouter.get('/connections',protect,getUserConnections)

////////////////////////////connnection page
userRouter.post('/unfollow',protect,unfollowUsers)
userRouter.post('/accept',protect,acceptConnectionRequest)



/////
userRouter.post('/profiles',protect,getUserProfiles)

 userRouter.get('/recent-messages',protect,getUserRecentMessages)


export default userRouter