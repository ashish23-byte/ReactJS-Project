import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full px-10 py-4 flex justify-between items-center text-white ">
      
      <h1 className="text-2xl font-bold tracking-wide">
        EV<span className="text-green-400">-olution</span>
      </h1>

      <ul className="flex gap-8 text-lg">
        <li className="cursor-pointer hover:text-green-400">Home</li>
        <li className="cursor-pointer hover:text-green-400">Explore</li>
        <li className="cursor-pointer hover:text-green-400">About</li>
        <li className="cursor-pointer hover:text-green-400">Contact</li>
      </ul>

    </nav>
  )
}

export default Navbar
