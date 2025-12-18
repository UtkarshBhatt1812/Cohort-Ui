import React from 'react'

function Card()   {
  return (
    <div className='relative '>
        <div className=' flex max-h-40 w-40 flex-col py-4 px-8 rounded-md bg-white text-black justify-center items-center ' >
        <img src="." alt="Pfp" />
        <span>Name</span>
        <span>gmail</span><span>PhoneNo.</span><span>Address</span>
    </div>
    </div>
  )
}

export default Card