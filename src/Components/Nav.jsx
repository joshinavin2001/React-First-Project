import React, { useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";

const Nav = () => {
  const [isopen,setopen] =useState(false)
  return (
    <div>
     {/* div for nav  */}
     <nav className='flex justify-between items-center'>
      {/* div for logo  */}
      <div className='ml-0 sm:ml-10'>
        <img className='ml-5 mt-1 sm:ml-0 sm:mt-0' src="./Fisrt-Project-Img/brand_logo.png" alt="" />
      </div>

       {/* div for anchor tags    */}
       <div className='text-xl hidden sm:block'>
            <a className='px-4' href="#">Menu</a>
            <a className='px-4' href="#">Location</a>
            <a className='px-4' href="#">About</a>
            <a className='px-4' href="#">Contact</a>
       </div>
       <button onClick={()=>{
        setopen(!isopen)
       }} className=' block sm:hidden'><GiHamburgerMenu /></button>
           {/* div for login button  */}
           <div className='hidden sm:block'>
            <button className='mr-15 text-xl bg-red-500 rounded active:scale-x-90 text-white py-0.5 px-2'>Login</button>
           </div>
     </nav>

      {/* for mobible  */}
        <div className={` ${isopen?"block":"hidden"} text-xl block sm:hidden bg-red-500 text-white mt-2`}>
            <a className='px-4 block py-1' href="#">Menu</a>
            <a className='px-4 block py-1' href="#">Location</a>
            <a className='px-4 block py-1' href="#">About</a>
            <a className='px-4 block py-1' href="#">Contact</a>

             <div className='block sm:hidden'>
            <button className='mr-15 text-xl bg-green-400 rounded active:scale-x-90 py-0.5 px-2 border-5 border-white ml-4 mb-2 text-black font-bold mt-2'>Login</button>
           </div>
       </div>

    </div>
  )
}

export default Nav