"use client"
import React from 'react'
import { useRouter } from "next/navigation"
import DashboardComponent from '@/components/Dashboard'
import { useSession } from 'next-auth/react'

const DashboardPage = () => {
    const { data: session, status } = useSession();
    const router = useRouter();

    if (status === 'loading') return null  // wait for auth to resolve

    if (!session) {
        router.push('/login')
        return null
    }

    return (
        <div><DashboardComponent /></div>
    )
}

export default DashboardPage