import React, { useState } from 'react'
import { MapPin, MessageCircle, Plus, UserPlus } from 'lucide-react'
// import { useSelector, useDispatch } from 'react-redux'
// import { useAuth } from '@clerk/clerk-react'
// import api from '../api/axios'
import { toast } from 'react-hot-toast'
import { dummyUserData } from '../assets/assets'

// import { useNavigate } from 'react-router-dom'
// import { fetchUser } from '../features/user/userSlice'

const UserCard = ({ user }) => {
    //     const currentUser = useSelector((state) => state.user.value)
    //    console.log("CURRENT USER:", currentUser)
    //     const { getToken } = useAuth()
    //     const dispatch = useDispatch()
    //     const navigate = useNavigate()

    // Safe checks for following & connections
    // const isFollowing = currentUser?.following?.some(f => f._id === user._id)
    // const isConnected = currentUser?.connections?.some(c => c._id === user._id)

    // FOLLOW USER
    // const handleFollow = async () => {
    //     if (isSelf) return

    //     try {
    //         const token = await getToken()

    //         const { data } = await api.post(
    //             'api/user/follow',
    //             { id: user._id },
    //             { headers: { Authorization: `Bearer ${token}` } }
    //         )
    //         console.log("dataaaaaaa",data)

    //         if (data.success) {
    //             toast.success(data.message)
    //             dispatch(fetchUser(token))
    //         } else {
    //             toast.error(data.message)
    //         }
    //     } catch (error) {
    //         toast.error(error.message)
    //     }
    // }

    // // CONNECT USER
    // const handleConnectionRequest = async () => {
    //     if (isConnected) return navigate(`/message/${user._id}`)

    //     try {
    //         setConnLoading(true)
    //         const token = await getToken()

    //         const { data } = await api.post(
    //             'api/user/connect',
    //             { id: user._id },
    //             { headers: { Authorization: `Bearer ${token}` } }
    //         )
    //         console.log("bbbbbbbbbbbbb",data)

    //         if (data.success) {
    //             toast.success(data.message)
    //             dispatch(fetchUser(token))
    //         } else {
    //             toast.error(data.message)
    //         }
    //     } catch (error) {
    //         toast.error(error.message)
    //     } finally {
    //         setConnLoading(false)
    //     }
    // }
    const currentUser = dummyUserData
    const handleFollow = async () => { }
    const handleConnectionRequest = async () => { }

    return (
        <div className="p-4 pt-6 flex flex-col justify-between w-60 shadow border border-gray-200 rounded-md hover:shadow-lg hover:scale-[1.02] transition">
            <div className="text-center">
                <img src={user.profile_picture} alt="" className="rounded-full w-16 shadow-md mx-auto" />

                <p className="mt-4 font-semibold">{user.full_name}</p>

                {user.username && <p className="text-gray-500">@{user.username}</p>}

                {user.bio && (  <p className="text-gray-600 mt-2 text-center text-sm px-4">
                        {user.bio}
                    </p>
                )}
            </div>

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-600">
                <div className="flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1">
                    <MapPin className="w-4 h-4" />
                    {user.location}
                </div>

                <div className="flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1">
                    <span>{ user.followers.length }</span> Followers
                </div>
            </div>

            <div className="flex mt-4 gap-2">
                {/* FOLLOW BUTTON */}
                <button
                    disabled={currentUser?.following.includes(user._id)}
                    onClick={handleFollow}
                    className="w-full py-2 rounded-md flex justify-center items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-900 hover:from-indigo-600 hover:to-purple-700 text-white active:scale-95 transition disabled:opacity-85"
                >
                    <UserPlus className="w-4 h-4" />
                    {currentUser?.following.includes(user._id) ? 'Following' : 'Follow'}
                </button>

                {/* CONNECT / MESSAGE BUTTON */}
                <button
                    onClick={handleConnectionRequest}
                    className="flex items-center justify-center w-20 text-slate-500 group rounded-md cursor-pointer active:scale-95 transition border border-gray-300 disabled:opacity-50"
                >
                    {
                        currentUser?.connections.includes(user._id) ? (
                            <MessageCircle className="w-5 h-5 group-hover:scale-105 transition" />
                        ) : (
                            <Plus className="w-5 h-5 group-hover:scale-105 transition" />
                        )}
                </button>
            </div>
        </div>
    )
}

export default UserCard


