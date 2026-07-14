import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-blue-950  text-white flex h-20 items-center px-4 justify-between">
      <div className="logo flex text-3xl font-bold " >Get Me A Funding</div>
        <ul className="flex text-[20px] justify-between gap-4">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Donate</li>
            <li>Fundraise</li>
        </ul>
    </nav>
  )
}

export default Navbar