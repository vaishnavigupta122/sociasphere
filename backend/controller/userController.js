import User from "../models/User.js";
import imagekit from "../configs/imagekit.js";
import fs from "fs";

import { inngest } from "../inngest/index.js";
import Connection from "../models/Connection.js";

// Get user data using userId
export const getUserData = async (req, res) => {
  try {
    const { userId } = req.auth();
    const user = await User.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//  Update user data
export const updateUserData = async (req, res) => {
  try {
    const { userId } = req.auth();
    let { username, bio, location, full_name } = req.body;
    const tempUser = await User.findById(userId);

    // Keep old username if none provided
    !username && (username = tempUser.username)

    // Check if username already exists
    if (tempUser.username !== username) {
      const existingUser = User.findOne({ username });
      if (existingUser) {
        username = tempUser.username; // keep old username
      }
    }

    const updateData = {
      username,
      bio,
      location,
      full_name,
    };

    // Handle profile and cover images
    const profile = req.files.profile && req.files.profile[0]
    const cover = req.files.cover && req.files.cover[0]

    // Upload profile picture
    if (profile) {
      const buffer = fs.readFileSync(profile.path);
      const response = await imagekit.upload({
        file: buffer,
        fileName: profile.originalname,
      });

      const url = imagekit.url({
        path: response.filePath,
        transformation: [
          { quality: "auto" },
          { format: "webp" },
          { width: "512" },
        ],
      });

      updateData.profile_picture = url;
      fs.unlinkSync(profile.path); // delete temp file
    }

    // Upload cover photo
    if (cover) {
      const buffer = fs.readFileSync(cover.path);
      const response = await imagekit.upload({
        file: buffer,
        fileName: cover.originalname,
      });

      const url = imagekit.url({
        path: response.filePath,
        transformation: [
          { quality: "auto" },
          { format: "webp" },
          { width: "1280" },
        ],
      });

      updateData.cover_photo = url;
      fs.unlinkSync(cover.path);
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });

    res.json({
      success: true,
      user: updatedUser,
      message: "Profile updated successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Discover users
export const discoverUsers = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { input } = req.body;

    const allUsers = await User.find({
      $or: [
        { username: new RegExp(input, "i") },
        { email: new RegExp(input, "i") },
        { full_name: new RegExp(input, "i") },
        { location: new RegExp(input, "i") },
      ],
    });

    const filteredUsers = allUsers.filter(
      (user) => user._id.toString() !== userId.toString()
    );

    res.json({ success: true, users: filteredUsers });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Follow user
export const followUsers = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { id } = req.body;

    const user = await User.findById(userId);

    // FIX HERE
    const alreadyFollowing = user.following
      .map(f => f.toString())
      .includes(id.toString());

    if (alreadyFollowing) {
      return res.json({
        success: false,
        message: "You are already following this user",
      });
    }

    // follow user
    user.following.push(id.toString());
    await user.save();

    const toUser = await User.findById(id);

    // also convert here for safety
    toUser.followers.push(userId.toString());
    await toUser.save();

    res.json({ success: true, message: "Now you are following this user" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
;

// Unfollow user
export const unfollowUsers = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { id } = req.body;

    const user = await User.findById(userId);
    user.following = user.following.filter(
      (u) => u.toString() !== id.toString()
    );
    await user.save();

    const toUser = await User.findById(id);
    toUser.followers = toUser.followers.filter(
      (u) => u.toString() !== userId.toString()
    );
    await toUser.save();

    res.json({
      success: true,
      message: "You are no longer following this user",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};





///////////////////////////////////////////////////////////////////////


///////send connection request 
export const sendConnectionRequest = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { id } = req.body;

    // 1. Check limit (20/day)
    const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const connectionRequests = await Connection.find({
      from_user_id: userId,
      createdAt: { $gt: last24Hours }   // FIXED
    });

    if (connectionRequests.length >= 20) {
      return res.json({
        success: false,
        message: "You have sent more than 20 connection requests in the last 24 hours"
      });
    }

    // 2. Check if already connected or pending
    const connection = await Connection.findOne({
      $or: [
        { from_user_id: userId, to_user_id: id },
        { from_user_id: id, to_user_id: userId }
      ]
    });

    if (!connection) {
      const newConnection = await Connection.create({
        from_user_id: userId,
        to_user_id: id
      });

      ///////////////////////////////////////event adddd story controoler k badddd

      await inngest.send({
        name: 'app/connection-request',
        data: { connectionId: newConnection._id }
      })
      //////////////////////////////////////////////

      return res.json({ success: true, message: "Connection request sent succesfully" });
    }

    else if (connection && connection.status === "accepted") {
      return res.json({ success: false, message: "Already connected with user" });
    }

    return res.json({ success: false, message: "Connection request pending" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


///////get user connectoon
export const getUserConnections = async (req, res) => {
  try {
    const { userId } = req.auth();
    console.log("UserID:", userId);

    const user = await User.findById(userId)
      .populate("connections followers following");

    const connections = user.connections;
    const followers = user.followers;
    const following = user.following;

    const pendingConnections =
      (await Connection.find({
        to_user_id: userId,
        status: "pending"
      }).populate("from_user_id"))
        .map(connection => connection.from_user_id);
    console.log("Pending:", pendingConnections)

    res.json({
      success: true,
      connections,
      followers,
      following,
      pendingConnections
    });

    console.log({
      connections: user.connections,
      followers: user.followers,
      following: user.following,
      pendingConnections
    });


  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// accpet connectopn request


export const acceptConnectionRequest = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { id } = req.body;

    const connection = await Connection.findOne({
      from_user_id: id,
      to_user_id: userId
    });

    if (!connection) {
      return res.json({ success: false, message: "Connection not found" });
    }

    // 1. Add both users to each other's connection list
    const user = await User.findById(userId);
    user.connections.push(id)
    await user.save();


    const toUser = await User.findById(id);
    toUser.connections.push(user)
    await toUser.save();

    // 2. Update the connection
    connection.status = "accepted";
    await connection.save();

    res.json({ success: true, message: "Connection accepted" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ///////////////////////profilr
// export const getUserProfiles = async (req, res) => {
//   try {
//     const { profileId } = req.body;

//     if (!profileId) {
//       return res.status(400).json({
//         success: false,
//         message: "profileId is required"
//       });
//     }

//     const profile = await User.findById(profileId);

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: "Profile not found"
//       });
//     }

//     const posts = await Post.find({ user: profileId })
//       .populate("user");

//     return res.status(200).json({
//       success: true,
//       profile,
//       posts
//     });

//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };
