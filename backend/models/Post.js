import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    user: { type: String, required: true, ref: 'User' },
    content: { type: String },
    image_url: { type: [String], default: [] },
     post_type: { type: String, enum: ['text', 'image', 'text_with_image'], required: true },
    likes_count: [{ type: String, ref: 'User' }],

},
    {
        timestamps: {
            createdAt: true,
            updatedAt: true,
        }
    }
)




const Post = mongoose.model('Post', postSchema)

export default Post