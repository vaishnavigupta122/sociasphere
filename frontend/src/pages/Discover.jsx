import React, { useEffect, useState } from 'react'
import { dummyConnectionsData } from '../assets/assets'
import { Search } from 'lucide-react'
 import UserCard from '../component/UserCard'
import Loading from '../component/Loading'
// import { useAuth } from '@clerk/clerk-react'
// import api from '../api/axios'
import { toast } from 'react-hot-toast'
// import { useDispatch } from 'react-redux'
// import { fetchUser } from '../features/user/userSlice'
const Discover = () => {
  const [input, setInput] = useState('')
  const [users, setUsers] = useState(dummyConnectionsData)
  const [loading, setLoading] = useState(false)

//   const { getToken } = useAuth()
//   const dispatch = useDispatch()

//   const handleSearch = async (e) => {
//     if (e.key === 'Enter') {
//       try {
//         setLoading(true)
//         setUsers([])

//         const { data } = await api.post('api/user/discover', { input },
//           {
//             headers: { Authorization: `Bearer ${await getToken()}` }
//           })

//         if (data.success) {
//           setUsers(data.users)
//         } else {
//           toast.error(data.message)
//         }
//         setLoading(false)
//         setInput('')
//       }
//       catch (error) {
//         toast.error(error.message)
//       }
//       setLoading(false)
//     }
//   }
//   useEffect(() => {
//     getToken().then(token => {
//       dispatch(fetchUser(token)).then(res => {
//         console.log("Redux fetchUser payload:", res.payload);
//       })
//     })
//   }, [])
const  handleSearch = async (e) => {
   if(e.key==='Enter'){
     setUsers([])
    setLoading(true)
    setTimeout(()=>{
        setUsers(dummyConnectionsData)
        setLoading(false)
    },1000)
   }
}


  return (
    <div className='min-h-screen bg-gradient-to-b from-slate-50 to-white' >
      <div className='max-w-6xl mx-auto p-6'>

        {/* title */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-slate-900 mb-2'>
            Discover People
          </h1>
          <p className='text-slate-600'>
            Connect with amazing people and grow your network
          </p>
        </div>

        {/* search */}
        <div className='mb-8 shadow-md rounded-md border border-slate-200/60 bg-white/80'>
          <div className='p-6'>
            <div className='relative'>
              <Search className='absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5' />
              <input onChange={(e) => setInput(e.target.value)} value={input} onKeyUp={handleSearch} type="text" placeholder="Search people by name ,username,bio,or location...... " className='pl-10 sm:pl-12 py-2 w-full border border-gray-300 rounded-md max-sm:text-sm' />

            </div>
          </div>
        </div>
        {/* user carddddd data */}
        <div className='flex flex-wrap gap-6' >
        
         {users.map((user) => (
            <UserCard user={user} key={user._id} />
          ))} 
        
        </div>
        {
          loading && (
            <Loading height='60vh' />
          )
        }

      </div>
    </div>
  )
}

export default Discover