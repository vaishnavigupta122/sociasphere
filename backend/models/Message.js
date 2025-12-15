import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    from_user_id: { type: String, required: true, ref: 'User' },
    to_user_id: { type: String, ref: 'User', required: true },
    text: { type: String, trim: true },
    message_type: [{ type: String, enum: ['text', 'image'] }],
    media_url: { type: String },
    seen: {
        type: Boolean,
        default: false
    }

},
    {
        timestamps: {
            createdAt: true,
            updatedAt: true,
        }
    }
)




const Message = mongoose.model('Message', messageSchema)

export default Message