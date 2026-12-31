import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 flex flex-col justify-center items-center gap-1 py-1  '>
        <div className='font-semibold text-white'>
        <span className='text-green-600 px-1'>&lt;</span>
        Pass
        <span className='text-green-600 px-1'>OP/&gt;</span>
      </div>
        <div className='flex text-white justify-center items-center'>
            Created with
            <img width={35} className='px-1' src="/heart.png" alt="" />
            by ChetanBhatta
        </div>
      
    </div>
    
  )
}

export default Footer
