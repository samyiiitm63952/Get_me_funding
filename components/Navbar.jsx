"use client"
import React from 'react'
import Link from 'next/link'
import { useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"


const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false)
  //  if (session) {
  //   return (
  //     <>
  //       Signed in as {session.user.email} <br />
  //       <button onClick={() => signOut()}>Sign out</button>
  //     </>
  //   )
  // }
  return (
    <nav className="bg-blue-950  text-white flex h-20 items-center px-4 justify-between">
      <Link href='/'>
      <div className="logo flex items-center justify-center text-3xl font-bold " >
        <span>
          <img src="/tea.gif" className='iteminv' width={50} alt="" />
          
        </span>
        Get Me A Funding</div></Link>
      {/* <ul className="flex text-[20px] justify-between gap-4">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Donate</li>
            <li>Fundraise</li>
        </ul> */}

      <div className='relative'>
        {session && <>
          <button id="dropdownDefaultButton" onClick={()=>{setshowdropdown(!showdropdown)}} onBlur={() => setTimeout(() => setshowdropdown(false), 100)} data-dropdown-toggle="dropdown" className="inline-flex mx-4 items-center justify-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 focus:outline-none transition-all duration-200" type="button">Welcome {session.user.email}
            <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
          </button>

          <div id="dropdown" className={`z-10 ${showdropdown?"":"hidden"} absolute right-26 top-16 bg-slate-800 border border-slate-700 rounded-xl shadow-xl w-48 text-white`}>
            <ul className="p-2 text-sm font-medium" aria-labelledby="dropdownDefaultButton">
              <li>
                <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-slate-700 hover:text-white rounded-lg transition-colors">Dashboard</Link>
              </li>
              <li>
                <Link href="/settings" className="inline-flex items-center w-full p-2 hover:bg-slate-700 hover:text-white rounded-lg transition-colors">Settings</Link>
              </li>
              <li>
                <Link href="/earnings" className="inline-flex items-center w-full p-2 hover:bg-slate-700 hover:text-white rounded-lg transition-colors">Earnings</Link>
              </li>
              <li>
                <button onClick={() => { signOut() }} className="inline-flex items-center w-full p-2 text-left hover:bg-slate-700 hover:text-white rounded-lg transition-colors cursor-pointer">Sign out</button>
              </li>
            </ul>
          </div></>}

        {!session && <Link href={"/login"} >
          <button type="button" className="text-white mx-1 cursor-pointer rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium text-sm px-4 py-2.5 text-center leading-5"  >Login</button>
        </Link>}

      </div>

    </nav>
  )
}

export default Navbar