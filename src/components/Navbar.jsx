import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-slate-700 text-white py-2'>
        <div className="logo">
            <span className='text-xl font-bold mx-8'>TodoApp</span>
        </div>
        <ul className='flex  gap-5 mx-9'>
            <li className='cursor-pointer hover:font-bold transition-all duration-100'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all duration-100'>About</li>
            <li className='cursor-pointer hover:font-bold transition-all duration-100'>Contact Us</li>
        </ul>
    </nav>
  )
}

export default Navbar