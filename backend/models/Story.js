import mongoose from "mongoose";

const storySchema = new mongoose.Schema({
    user: { type: String, required: true ,ref:'User' },
    content: { type: String },
    media_url: { type: String},
    media_type: { type: String, enum:['text','image','video'],required:true },
    views_count: [{ type: String, ref:'User' }],
    background_color:{type:String}

},
    {
        timestamps: {
            createdAt: true,
            updatedAt: true,
        }
    }
)




const Story = mongoose.model('Story', storySchema)


export default Story