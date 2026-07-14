"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"


const Navbar = () => {
  const {data:session}=useSession();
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
      <div className="logo flex items-center justify-center text-3xl font-bold " >
        <span>
          <img src="/tea.gif" width={50} alt="" />
        </span>
        Get Me A Funding</div>
      {/* <ul className="flex text-[20px] justify-between gap-4">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Donate</li>
            <li>Fundraise</li>
        </ul> */}

      <div>
        {session&& <Link href={"/dashboard"} >
        <button type="button" className="text-white mx-1 cursor-pointer rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"  >Dashboard</button>
        </Link> }

        {session&& 
        <button onClick={()=>{signOut()}} type="button" className="text-white mx-1 cursor-pointer rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"  >Logout</button>
         }

         {!session &&  <Link href={"/login"} >
        <button type="button" className="text-white mx-1 cursor-pointer rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"  >Login</button>
        </Link>}
       
      </div>

    </nav>
  )
}

export default Navbar