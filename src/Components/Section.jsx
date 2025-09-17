import React from 'react'

const Section = () => {
  return (
    <div>
      <section className=' mt-15 flex justify-around ml-8 '>

  
              {/* this is content div  */}

       <div className='w-150' >
        <h1 className='text-5xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl  font-bold'>YOUR FEET DESERVE THE BEST</h1>
        <p className='w-95 mt-4'>YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES. YOUR FEET DESERVE THE BEST ABD WE'RE HERE TO HELP YOU WITH OUR SHOES.</p>

            <div className='block sm:hidden'>
        <img  src="./Fisrt-Project-Img/shoe_image.png" alt="" />
       </div>
         
      {/* buttons div  */}

       <div className='mb-5 mt-5'>
        <button className='py-1 px-8 bg-red-500 text-white rounded active:scale-90 font-bold cursor-pointer'>Shop Now</button>
        <button className='py-0.5 px-8 border-2 ml-5 font-bold cursor-pointer rounded' >Category</button>
       </div>
      
      {/* available on div  */}
      <div className='mt-2'>
        <p> Also Available On</p>
        <div className='flex gap-2 mt-2'>
            <img src="./Fisrt-Project-Img/flipkart.png" alt="" />
            <img src="./Fisrt-Project-Img/amazon.png" alt="" />
        </div>
      </div>
             </div>

       {/* this is img div  */}
     <div className='hidden sm:block'>
        <img  src="./Fisrt-Project-Img/shoe_image.png" alt="" />
       </div>
      </section>
    </div>
  )
}

export default Section

























   
       
       
      

     
      
