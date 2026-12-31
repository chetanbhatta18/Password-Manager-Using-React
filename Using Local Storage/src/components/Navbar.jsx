import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-slate-800 text-2xl text-white py-3'>
        <div className='w-[80%]  m-auto flex justify-between items-center '>
      <div className='font-semibold'>
        <span className='text-green-600 px-1'>&lt;</span>
        Pass
        <span className='text-green-600 px-1'>OP/&gt;</span>
      </div>
      <a href="https://github.com/chetanbhatta18/Password-Manager-Using-React" target="_blank" ><button className='bg-green-700 flex gap-1 px-1 py-0.5 items-center rounded-full cursor-pointer ring '>
        <img src="/github.svg" className='invert max-[350px]:w-6.25 max-[350px]:h-6.25 ' alt="github" />
        <h1 className='max-[350px]:text-[16px] '>Github</h1>
      </button></a>
      </div>
    </div>
  )
}

export default Navbar
