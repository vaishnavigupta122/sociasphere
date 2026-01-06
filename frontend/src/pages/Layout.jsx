import React from 'react'
import SideBar from '../component/SideBar'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { X } from 'lucide-react'
import { Menu } from 'lucide-react'
import { dummyUserData } from '../assets/assets'
import Loading from '../component/Loading'
 import { useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
  const user = useSelector((state) => state.user.value)
  const [sideBarOpen, setSideBarOpen] = useState(false)

  return user ? (
    <>
      {/* ✅ TOASTER YAHAN HONA CHAHIYE */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: { zIndex: 99999 }
        }}
      />

      <div className='w-full flex h-screen'>
        <SideBar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />
        <div className='flex-1 bg-slate-50'>
          <Outlet />
        </div>

        {sideBarOpen ? (
          <X
            className='absolute top-3 right-3 p-2 z-50 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden'
            onClick={() => setSideBarOpen(false)}
          />
        ) : (
          <Menu
            className='absolute top-3 right-3 p-2 z-50 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden'
            onClick={() => setSideBarOpen(true)}
          />
        )}
      </div>
    </>
  ) : (
    <Loading />
  )
}


export default Layout






