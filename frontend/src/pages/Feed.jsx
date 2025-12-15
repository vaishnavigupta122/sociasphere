import React, { useEffect, useState } from 'react'
import { assets, dummyPostsData } from '../assets/assets'
import StoriesBar from '../component/StoriesBar'
import PostCard from '../component/PostCard'
import RecentMessages from '../component/RecentMessages'
import Loading from '../component/Loading'
// // import { useAuth } from '@clerk/clerk-react'
// // import api from '../api/axios'
// // import { toast } from 'react-hot-toast'
// //   const { getToken } = useAuth()
// //   const fetchFeeds = async () => {
// //     try {
// //       setLoading(true)
// //       const { data } = await api.get('api/post/feed', {
// //         headers: { Authorization: `Bearer ${await getToken()}` }
// //       })

// //       console.log("API Response:", data)

// //       if (data.success ) {
// //         console.log('vvv',data.posts)
// //         setFeeds(data.posts)  // <-- fixed here
// //       } else {
// //         toast.error(data.message)
// //       }
// //     } catch (error) {
// //       toast.error(error.message)
// //     }
// //     setLoading(false)

// //   }
// //   useEffect(() => { fetchFeeds() }, [])

const Feed = () => {
    const [feeds, setFeeds] = useState([])
    const [loading, setLoading] = useState(true)
     const fetchFeeds=async()=>{
    setFeeds(dummyPostsData)
      setLoading(false)

 }
useEffect(()=>{
    fetchFeeds()
},[])
    return !loading ? (
        <div className='h-full overflow-y-scroll no-scrollbar py-10 xl:pr-5 flex items-start justify-center xl:gap-8' >
            {/* stories and post list */}
            <div>
                <StoriesBar />
                <div className='p-4 space-y-6' >
                    
                    {feeds.map((post) => (
                        <PostCard key={post._id} post={post} />
                    ))}
                </div>
            </div>
            {/* right SideBar */}
            <div className='  sticky top-0' >
                <div className='max-w-xs bg-white text-xs p-4  rounded-md inline-flex flex-col gap-2 shadow'>
                    <h3 className='text-slate-800 font-semibold'>
                        Sponsored
                    </h3>
                    <img src={assets.sponsored_img} className='w-full h-auto rounded-md' alt="" />
                    <p className='text-slate-600'>
                        Email Marketing
                    </p>
                    <p className='text-slate-400'>
                        SuperChange your marketing with a powerfull,easy-to-use plateform built for resultes.
                    </p>
                </div>

                <RecentMessages />
            </div>
        </div>
    ):<Loading />
}

export default Feed