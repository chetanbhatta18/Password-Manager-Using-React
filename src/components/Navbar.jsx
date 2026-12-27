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
      <button className='bg-green-700 flex gap-1 px-1 py-0.5 rounded-full cursor-pointer '>
        <img src="/github.svg" className='invert ' alt="github" />
        <h1>Github</h1>
      </button>
      </div>
    </div>
  )
}

export default Navbar
