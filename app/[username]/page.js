import React from 'react'
import PaymentPage from '@/components/PaymentPage';
import { notFound } from 'next/navigation'
import connectDB from '@/db/connectDb';
import User from '../models/User';

export async function generateMetadata({ params }) {
  const { username } = await params;
  return {
    title: `@${username} | Get Me A Funding`,
    description: `Support ${username} on Get Me A Funding. Help them keep creating amazing content.`,
  };
}
const Username = async ({ params }) => {
  const { username } = await params;
  const checkUser = async () => {
    await connectDB();
    let u = await User.findOne({ username: username })
    if (!u) return notFound();
  }
  await checkUser();

  return (<>
    <PaymentPage username={username} />
  </>)
}

export default Username