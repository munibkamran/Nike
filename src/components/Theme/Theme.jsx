import React from 'react'
import { IoSunny } from "react-icons/io5";
import { IoIosMoon } from "react-icons/io";
const Theme = ({ThemeControl, isDark}) => {
  return (
    <div className='border border-gray-300 rounded-full h-8.5 w-8.5 flex items-center justify-center'>
      { 
       isDark ? 
        <IoSunny size={23} className=''/> 
        :<IoIosMoon size={23} className=''/>
      }
    </div>
  )
}

export default Theme
