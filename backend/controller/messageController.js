import fs from "fs"
import imagekit from "../configs/imagekit.js";
import Message from "../models/Message.js"


const connections = {}

//////////contoller functiom for the see enpoint
export const ssrController = async (req, res) => {
    const { userId } = req.params;
    console.log("New client connected:", userId);

    // Set SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.flushHeaders();

    // Store client connection
    connections[userId] = res;

    // Send initial message
    res.write('log: "Connected to SSE stream\n\n');


    // Handle disconnect
    req.on("close", () => {
        delete connections[userId];
        console.log("Client disconnected:");
    });
};


/////send messagesssss
export const sendMessage = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { to_user_id, text } = req.body;
        const image = req.file;

        let media_url = "";
        let message_type = image ? "image" : "text";

        // Upload image if present
        if (message_type === "image") {
            const fileBuffer = fs.readFileSync(image.path);

            const uploadRes = await imagekit.upload({
                file: fileBuffer,
                fileName: image.originalname,
            });

            media_url = imagekit.url({
                path: uploadRes.filePath,
                transformation: [
                    {
                        quality: 'auto',

                    },
                    {
                        format: 'webp'
                    },
                    {
                        width: '1280'
                    }
                ]
            })

        }

        // Create message
        const message = await Message.create({
            from_user_id: userId,
            to_user_id,
            text,
            message_type,
            media_url,
        });

        res.json({
            success: true,
            message
        });

        const messageWithUser = await Message.findById(message._id)
            .populate("from_user_id");



        // Send via SSE if user is connected
        if (connections[to_user_id]) {
            connections[to_user_id].write(
                `data: ${JSON.stringify(messageWithUser)}\n\n`
            );
        }

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message,
        });
    }
};

////////////get chaat message
export const getChatMessages = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { to_user_id } = req.body;

        const messages = await Message.find({
            $or: [
                { from_user_id: userId, to_user_id },
                { from_user_id: to_user_id, to_user_id: userId },
            ],
        }).sort({ createdAt: -1 });
        ////////mark message as seeennnnn
        await Message.updateMany({
            from_user_id: to_user_id,
            to_user_id: userId
        }, {
            seen: true
        })
        res.json({
            success: true,
            messages,
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message,
        });
    }
};

///////////////recent message
export const getUserRecentMessages = async (req, res) => {
    try {
        const { userId } = req.auth()
        const messages = await Message.find({
            to_user_id: userId
        }.populate('from_user_id  to_user_id')).sort({ createdAt: -1 });
        res.json({
            success: true,
            messages,
        });

    }
    catch (error) {
        res.json({
            success: false,
            message: error.message,
        });
    }
}









