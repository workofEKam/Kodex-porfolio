import React from 'react'

function Projects() {
  return (
    <div className='bg-white h-[300vh] w-full'>
         <div className='flex items-center justify-center tracking-widest '>
          <h1 className='text-[200px] text-transparent bg-clip-text bg-linear-to-b from-[#d1cccc] to-[#fcfcfc] '>Projects</h1>
        </div>
        <div className='flex-row space-y-5 gap-5 sticky '>
            <div className='h-[100vh] w-full bg-red-600 sticky top-0 '> projec 1</div>
            <div className='h-[100vh] w-full bg-blue-400 sticky top-0 '> project 2</div>
            <div className='h-[100vh] w-full bg-green-700 sticky top-0 '>project 3</div>
        </div>
    </div>
  )
}

export default Projects
