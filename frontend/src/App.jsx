import React, { useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Login from './pages/Login'
import { useUser } from '@clerk/clerk-react'
import toast, { Toaster } from 'react-hot-toast'
import Layout from './pages/Layout'
import Feed from './pages/Feed'
import Messages from './pages/Messages'
import Connections from './pages/Connections'
import Discover from './pages/Discover'
import Profile from './pages/Profile'
import CreatePost from './pages/CreatePost'
import ChatBox from './pages/ChatBox'
import { useAuth } from '@clerk/clerk-react'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchUser } from './features/user/userSlice'
import { fetchConnections } from './features/connections/connectionsSlice'
import { addMessages } from './features/messages/messagesSlice'
import Notification from './component/Notification'

const App = () => {
  const { user } = useUser()
  const dispatch = useDispatch()

  //gave token
  const { getToken } = useAuth()

  ///notificarton
  const { pathname } = useLocation()
  const pathNameRef = useRef(pathname)
  console.log("PATH:", pathNameRef.current)



  useEffect(() => {
    const fetchData = async () => {
      // console.log("USER:", user);
      if (user) {
        const token = await getToken();
        // console.log("TOKEN:", token);
        dispatch(fetchUser(token));
        dispatch(fetchConnections(token))
      }
    };
    fetchData();
  }, [user, getToken, dispatch]);

  useEffect(() => {
    pathNameRef.current = pathname
  }, [pathname])



  useEffect(() => {
    if (user) {
          console.log("SSE CONNECTING FOR:", user.id)

 const eventSource = new EventSource(
    `${import.meta.env.VITE_BASEURL}/api/message/${user.id}`
  )
      eventSource.onmessage = (event) => {
          console.log("FRONTEND SSE RECEIVED:", event.data);

        const message = JSON.parse(event.data)



    if (pathNameRef.current === `/messages/${message.from_user_id._id}`) {
          dispatch(addMessages(message))

        }

        else {
          toast.custom((t) => (
            <Notification t={t} message={message} />
          ),
            {
              position: "bottom-right",
              duration: 5000,
            }
          )
        }
      }

  eventSource.onerror = () => {
    console.error("SSE connection error")
    eventSource.close()
  }




      return () => {
        eventSource.close()
      }
    }
  }, [user, dispatch])


  return (
    <>
    <Toaster />

      <Routes>
        <Route path='/' element={!user ? <Login /> : <Layout />}>
          <Route index element={<Feed />} />
          <Route path='messages' element={<Messages />} />
          <Route path='/connections' element={<Connections />} />
          <Route path='discover' element={<Discover />} />
          <Route path='profile' element={<Profile />} />
          <Route path='profile/:profileId' element={<Profile />} />
          <Route path='/create-post' element={<CreatePost />} />
          <Route path='messages/:userId' element={<ChatBox />} />

        </Route>
      </Routes>
    </>
  )
}

export default App