"use client"
import React from 'react'
import {useRouter} from "next/navigation"
import { signIn,signOut,useSession } from 'next-auth/react'

const Dashboard = () => {
    const {data:session} = useSession();
    const router = useRouter();
    if(!session){
        router.push('/login')
    }
    
  return (
    <div>dashboard</div>
  )
}

export default Dashboard