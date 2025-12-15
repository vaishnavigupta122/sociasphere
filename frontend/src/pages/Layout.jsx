import React from 'react'
import SideBar from '../component/SideBar'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { X } from 'lucide-react'
import { Menu } from 'lucide-react'
import { dummyUserData } from '../assets/assets'
import Loading from '../component/Loading'
// import { useSelector } from 'react-redux'


const Layout = () => {

    ///////dummmy dataremove and use the use selector to dispaky the ftetch dtaa
    //    const user = useSelector((state) => state.user.value)
    // console.log("REDUX USER:", user);

    const [sideBarOpen, setSideBarOpen] = useState(false)
    const user = dummyUserData
    return user ? (

        <div className='w-full flex h-screen' >
            <SideBar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />
            <div className='flex-1 bg-slate-50'>
                <Outlet />
            </div>
            {
                sideBarOpen ?
                    <X className='absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden'
                        onClick={() => setSideBarOpen(false)}
                    />
                    : <Menu className=' absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden'
                        onClick={() => setSideBarOpen(true)}
                    />
            }
        </div>
    ) : (
        <h1><Loading />  </h1>
    )
}

export default Layout






