
import fs from "fs"
import imagekit from "../configs/imagekit.js";
import Post from "../models/Post.js";
import User from "../models/User.js";





//addd post
export const addPost = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { content, post_type } = req.body;
        const images = req.files || [];

        let image_url = [];

        if (images.length > 0) {
            image_url = await Promise.all(
                images.map(async (image) => {
                    const fileBuffer = fs.readFileSync(image.path);
                    const response = await imagekit.upload({
                        file: fileBuffer,
                        fileName: image.originalname,
                        folder: "posts",
                    });

                    // Generate optimized URL
                    return imagekit.url({
                        path: response.filePath,
                        transformation: [
                            { quality: "auto" },
                            { format: "webp" },
                            { width: "1280" },
                        ],
                    });
                })
            );
        }

        await Post.create({
            user: userId,
            content,
            image_url,
            post_type,
        });

        res.json({
            success: true,
            message: "Post created successfully",
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


////////////////////////////////////////get postttttt
// export const getFeedPosts = async (req, res) => {
//     try {
//         const { userId } = req.auth();
//         const user = await User.findById(userId);

//         const userIds = [
//             userId,
//             ...(user.connections || []),
//             ...(user.following || [])
//         ];

//         const posts = await Post.find({
//             user: { $in: userIds }
//         })
//             .populate("user")
//             .sort({ createdAt: -1 });

//         res.json({
//             success: true,
//             posts,
//         });

//     } catch (error) {
//         console.log(error);
//         res.json({ success: false, message: error.message });
//     }
// };

export const getFeedPosts = async (req, res) => {
    try {
        const { userId } = req.auth(); // ensure this returns a valid ID
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const userIds = [
            userId,
            ...(user.connections || []),
            ...(user.following || [])
        ];

        const posts = await Post.find({
            user: { $in: userIds }
        })
            .populate("user")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            posts,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

///////////////like postssssss

export const likePost = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { postId } = req.body;

        const post = await Post.findById(postId);
        if (!post) {
            return res.json({ success: false, message: "Post not found" });
        }

        if (post.likes_count.includes(userId)) {
            post.likes_count = post.likes_count.filter(user => user !== userId);
            await post.save();
            return res.json({ success: true, message: "Post unliked" });
        } else {
            post.likes_count.push(userId);
            await post.save();
            return res.json({ success: true, message: "Post liked" });
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};
