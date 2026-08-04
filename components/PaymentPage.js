"use client"

import React, { useState } from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
import { fetchuser } from '@/actions/useractions'
import { fetchpayments } from '@/actions/useractions'
import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify'
import { useRouter } from 'next/navigation'



const PaymentPage = ({ username }) => {
  const { data: session } = useSession()
  const [paymentform, setPaymentform] = useState({ name: '', message: '', amount: '' })
  const [currentUser, setcurrentUser] = useState({})
  const [Payments, setPayments] = useState([])
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    getdata()
  }, [])

  useEffect(() => {
    if (searchParams.get('paymentdone') == "true" && session) {
      toast('Payment has been made', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      router.push(`/${username}`)
    }

  }, [searchParams, session])


  const handlechange = (e) => {
    setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
  }
  const getdata = async (params) => {
    let u = await fetchuser(username);
    setcurrentUser(u);
    let dbpayments = await fetchpayments(username);
    setPayments(dbpayments);

  }

  const pay = async (amount) => {
    try {
      let a = await initiate(amount, username, paymentform)
      let orderId = a.id
      var options = {
        "key": currentUser.razorpayid,
        "amount": amount,
        "currency": "INR",
        "name": "Buy me a coffee",
        "description": "Test Transaction",
        "image": "https://example.com/your_logo",
        "order_id": orderId,
        "callback_url": "http://localhost:3000/api/razorpay",
        "prefill": {
          "name": "<name>",
          "email": "<email>",
          "contact": "<phone>"
        },
        "notes": {
          "address": "Razorpay Corporate Office"
        },
        "theme": {
          "color": "#3399cc"
        }
      };
      var rzp1 = new Razorpay(options);
      rzp1.open();
    } catch (err) {
      console.error("Payment error:", err)
      alert("Payment failed: " + err.message)
    }
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />


      <div className='cover w-full bg-red-200 relative'>
        <img className='object-cover w-full h-[200px] sm:h-[280px] md:h-[350px]' src={currentUser.coverpic || "/cover.avif"} alt="cover" />
        <div className="pfp absolute bottom-[-15%] sm:bottom-[-25%] md:bottom-[-34%] left-1/2 -translate-x-1/2">
          <img className='w-[100px] h-[100px] sm:w-[160px] sm:h-[160px] md:w-[240px] md:h-[240px] object-cover rounded-full' src={currentUser.profilepic || "https://static.vecteezy.com/system/resources/thumbnails/050/393/628/small/cute-curious-gray-and-white-kitten-in-a-long-shot-photo.jpg"} alt="profile" />
        </div>

      </div>
      <div className="info flex flex-col gap-2 justify-center items-center mt-20 sm:mt-28 md:my-[132px] px-4">
        <div className='font-bold text-2xl md:text-3xl'>@{username}</div>

        <div className='text-slate-400 text-center'>
          Please help {`${username}`} get a coffee
        </div>
        <div className='text-slate-400 text-center'>
          {Payments.length} Payments . {currentUser.name} has raised Rs.{Payments.reduce((a, b) => a + b.amount, 0)}
        </div>
        <div className="payment w-full md:w-[80%] mt-4 pt-4 flex flex-col md:flex-row gap-4">
          <div className="supporter bg-slate-900 rounded-2xl p-6 md:p-10 w-full md:w-1/2">
            { /*Show list of all the supporters as a leaderboard*/}
            <h2 className='text-2xl font-bold pb-5' >Top 10 Supporters</h2>
            <ul className='mx-5 text-lg'>
              {Payments.length == 0 && <li>No payments yet</li>}
              {Payments.map((p, i) => {
                return <li key={p._id || i} className='my-2 flex gap-2 items-center '>
                  <img width={32} src="avatar.gif" alt="" />
                  {p.name} donated <span className='font-bold'>{p.amount}</span> with a message "{p.message}"</li>
              })

              }

            </ul>
          </div>
          <div className="makepayment bg-slate-900 rounded-2xl p-6 md:p-10 w-full md:w-1/2">
            <h2 className='text-2xl font-bold pb-5' >Make a Payment</h2>
            <div className="flex flex-col gap-2">
              <input onChange={handlechange} value={paymentform.name} name="name" type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Name' />
              <input onChange={handlechange} value={paymentform.message} name="message" type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Message' />
              <input onChange={handlechange} value={paymentform.amount} name="amount" type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Amount' />
              <button type="button" onClick={() => pay(paymentform.amount * 100)} className="text-white mt-2 w-1/3 sm:w-1/4 rounded-2xl self-center bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-6 py-3 text-center leading-5 disabled:from-slate-500" disabled={paymentform.name?.length < 3 || paymentform.message?.length < 5 || paymentform.amount<10} >Pay</button>

            </div>
            <div className='mt-4 flex gap-3 justify-center flex-wrap'>
              {/*or choose from these amounts */}
              <button className='bg-slate-800 w-1/3 sm:w-1/4 p-3 cursor-pointer rounded-lg' onClick={() => pay(1000)} >Pay $10</button>
              <button className='bg-slate-800 w-1/3 sm:w-1/4 p-3 cursor-pointer  rounded-lg' onClick={() => pay(2000)} >Pay $20</button>
              <button className='bg-slate-800 w-1/3 sm:w-1/4 p-3 cursor-pointer  rounded-lg' onClick={() => pay(3000)} >Pay $30</button>
            </div>
          </div>
        </div>
      </div>


    </>
  )
}

export default PaymentPage