import React, { useEffect, useState } from 'react'
import { dummyMessagesData, dummyUserData } from '../assets/assets'
import { useRef } from 'react'
import { ImageIcon, SendHorizontal } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { useAuth } from '@clerk/clerk-react'
import api from '../api/axios'
import { addMessages, fetchMessages, resetMessages } from '../features/messages/messagesSlice'
import { toast } from 'react-hot-toast';

const ChatBox = () => {
  const {messages} = useSelector((state) => state.messages)
  const { userId } = useParams()
  const { getToken } = useAuth()
  const dispatch = useDispatch()

  const [text, setText] = useState('')
  const [image, setImage] = useState(null)
  const [user, setUser] = useState(null)
  const messagesEndRef = useRef(null)

  const connections = useSelector((state) => state.connections.connections)


  const fetchUserMessages = async () => {
    try {
      const token = await getToken()
      dispatch(fetchMessages({ token, userId }))
    }
    catch (error) {
      toast.error(error.message);

    }
  }

  const sendMessage = async () => {
    try {
      if (!text && !image) return
      const token = await getToken()
      const formData = new FormData()
      formData.append('to_user_id', userId)
      formData.append('text', text)
      image && formData.append('image', image)

      const { data } = await api.post('/api/message/send', formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      console.log('mmmmm',data)

      if (data.success) {
        setText('')
        setImage(null)
        dispatch(addMessages(data.message))
      }
      else {
        throw new Error(data.message)
      }

    }
    catch (error) {
      toast.error(error.message);
    }
  }


  useEffect(() => {
    fetchUserMessages()
    return () => {
      dispatch(resetMessages())
    }
  }, [userId])

  useEffect(() => {
    if (connections.length > 0) {
      const user = connections.find(connection => connection._id === userId)
      setUser(user)
    }
  }, [connections, userId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

 return user && (
  <div className="flex flex-col h-screen">

    {/* HEADER */}
    <div className="flex items-center gap-2 p-2 md:px-10 bg-gradient-to-r from-indigo-50 to-purple-50 ">
      <img src={user.profile_picture} className="size-8 rounded-full" />
      <div>
        <p className="font-medium">{user.full_name}</p>
        <p className="text-sm text-gray-500 -mt-1">@{user.username}</p>
      </div>
    </div>

    {/* MESSAGES */}
    <div className="flex-1 overflow-y-auto p-5 md:px-10">
      <div className="space-y-4 max-w-4xl mx-auto">
        {[...messages]
          .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
          .map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.to_user_id !== user._id ? "justify-start" : "justify-end"
              }`}
            >
              <div className="p-2 max-w-sm bg-white rounded-lg shadow">
                {message.message_type === "image" && (
                  <img src={message.media_url} className="rounded mb-1" />
                )}
                <p>{message.text}</p>
              </div>
            </div>
          ))}
        <div ref={messagesEndRef} />
      </div>
    </div>

    {/* INPUT (FIXED BOTTOM) */}
    <div className=" bg-white ">
      <div className="flex items-center gap-3 max-w-xl mx-auto border shadow rounded-full px-4 py-2">
        <input
          type="text"
          className="flex-1 outline-none"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <label htmlFor="image">
          <ImageIcon className="size-6 text-gray-400 cursor-pointer" />
          <input
            type="file"
            id="image"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>

        <button
          onClick={sendMessage}
          className="bg-indigo-600 text-white p-2 rounded-full"
        >
          <SendHorizontal size={17} />
        </button>
      </div>
    </div>

  </div>
);

}
export default ChatBox