import React from 'react'

const Contact = () => {
  return (
    <div>
        <nav className='flex justify-between font-bold items-center'>
            <div className='ml-5 mt-2'>
                <img src="./Fisrt-Project-Img/brand_logo.png" alt="" />

            </div>
            <div className='sm:mr-10'>
                <a href="# "className='px-4'>Menu</a>
                <a href="# "className='px-4'>Location</a>
                <a href="# "className='px-4'>About</a>
            </div>
        </nav>
         {/* content section  */}
        <section className='ml-5 sm:ml-8 lg:ml-40 xl:ml-60 mt-10 sm:mt-14 lg:mt-17 xl:mt-20'>
            <div >
                <h1 className='text-4xl font-bold'>Contact Us</h1>
                <p className='w-100 sm:w-100 lg:w-150 xl:w-200'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae deserunt nihil quaerat enim ipsa. Officiis eos saepe, maxime commodi, pariatur soluta eveniet, quasi iure perferendis porro aliquid ea voluptas dignissimos!</p>

            </div>
             
          {/* forn section  */}


            <form className='md:flex gap-10 sm:mt-4 lg:mt-7 xl:mt-10'>
                  {/* to black button div  */}
                <div>
                         <div className='flex gap-3 mt-10'>
                    <div className='flex'> 
                         
            <button className='bg-zinc-900 text-white py-0.5 px-6   flex rounded'>
                     <img className='w-10 h-10' src="./Fisrt-Project-Img/ic_outline-message.png" alt="" /> Via Support Chat  </button>
                     </div>
                   <div>
                    <button className='bg-zinc-900 text-white py-1 px-8 flex mr-2 rounded'> <img className='mr-2' src="./Fisrt-Project-Img/Vector (1).png" alt="" /> <p>  Via a Call</p> </button>
                   </div>
                </div>
                {/* single white button div  */}
                <div>
                    <button className='border-2 py-1 px-29 md:px-22 mt-2 rounded flex '> <img className='mr-2 mt-1' src="./Fisrt-Project-Img/Vector.png" alt="" /> Via Email Form</button>
                 </div>
             {/* input divs  */}
                        <div className='mt-2'>
                            <label className='block ml-5  bg-white ' htmlFor="">Name</label>
                            <input className='border-2 w-82 md:w-75 ml-5' type="text" />
                        </div>
                        <div className='mt-2 relative '>
                            <label className='block ml-5  bg-white ' htmlFor="">Email</label>
                            <input className='border-2 w-82 md:w-75 ml-5 ' type="text" />
                        </div>
                        <div className='mt-2 relative '>
                            <label className='block ml-5  bg-white ' htmlFor="">Text</label>
                            <textarea  className='border-2 w-82 md:w-75 ml-5' name="text" id=""></textarea>
                      
                        </div >
                        <button className='bg-black text-white py-1 px-8 rounded ml-52 '>Submit</button>

                         
                </div>

                 {/* image div  */}
                 <div>
                    <img src="./Fisrt-Project-Img/Service 24_7-pana 1 (1).svg" alt="" />
                 </div>
        </form>
        </section>

        
    </div>
  )
}

export default Contact