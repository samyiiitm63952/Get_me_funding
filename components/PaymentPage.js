"use client"
import React,{useState} from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
const PaymentPage = ({username}) => {
    const {data:session} = useSession()
     const [paymentform , setPaymentform] = useState({})

     const handlechange = (e)=>{
        setPaymentform({...paymentform,[e.target.name]:e.target.value})
     }

  const pay = async (amount) => {
    let a = await initiate(amount,session?.user.name,paymentform)
    let orderId = a.id
    var options = {
        "key":process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
        "amount": amount, 
        "currency": "INR",
        "name": "Buy me a coffee", //your business name
        "description": "Test Transaction",
        "image": "https://example.com/your_logo",
        "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
        "callback_url": "http://localhost:3000/api/razorpay",
        "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
            "name": "<name>", //your customer's name
            "email": "<email>",
            "contact": "<phone>" //Provide the customer's phone number for better conversion rates 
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
  }

  return (
   <>
   <Script src="https://checkout.razorpay.com/v1/checkout.js" />

   
    <div className='cover w-full bg-red-200 relative'>
      <img className='object-cover w-full h-[350]' src="/cover.avif" alt="" />
      <div className="pfp absolute bottom-[-34%] right-[43.5%]">
        <img className='w-[240px] h-[240px] object-cover rounded-full' src="https://static.vecteezy.com/system/resources/thumbnails/050/393/628/small/cute-curious-gray-and-white-kitten-in-a-long-shot-photo.jpg" alt="" />
      </div>

    </div>
    <div className="info flex flex-col gap-2 justify-center items-center my-[132px]">
      <div className='font-bold text-3xl'>@{username}</div>

      <div className='text-slate-400' >
        Creating Animated art for VTT's
      </div>
      <div className='text-slate-400'>
        9,719 members. 82 posts. $15,450/release
      </div>
      <div className="payment w-[80%] mt-4 pt-4 flex gap-3">
        <div className="supporter bg-slate-900 rounded-2xl p-10  w-1/2 ">
          { /*Show list of all the supporters as a leaderboard*/}
          <h2 className='text-2xl font-bold pb-5' >Supporters</h2>
          <ul className='mx-5 text-lg'>
            <li className='my-2 flex gap-2 items-center '>
              <img width={32} src="avatar.gif" alt="" />
              Shubham donated <span className='font-bold'>$30</span> with a message "Donation with lots of 😊"</li>
              <li className='my-2 flex gap-2 items-center '>
              <img width={32} src="avatar.gif" alt="" />
              Shubham donated <span className='font-bold'>$30</span> with a message "Donation with lots of 😊"</li>
              <li className='my-2 flex gap-2 items-center '>
              <img width={32} src="avatar.gif" alt="" />
              Shubham donated <span className='font-bold'>$30</span> with a message "Donation with lots of 😊"</li>
              <li className='my-2 flex gap-2 items-center '>
              <img width={32} src="avatar.gif" alt="" />
              Shubham donated <span className='font-bold'>$30</span> with a message "Donation with lots of 😊"</li>
              <li className='my-2 flex gap-2 items-center '>
              <img width={32} src="avatar.gif" alt="" />
              Shubham donated <span className='font-bold'>$30</span> with a message "Donation with lots of 😊"</li>
          </ul>
        </div>
        <div className="makepayment bg-slate-900 rounded-2xl p-10 w-1/2">
         <h2 className='text-2xl font-bold pb-5' >Make a Payment</h2>
         <div className="flex flex-col gap-2">
          <input  onChange={handlechange} value={paymentform.name} name = "name" type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Name' />
          <input onChange={handlechange} value={paymentform.message} name = "message" type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Message' />
          <input  onChange={handlechange} value={paymentform.amount} name = "amount" type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Amount' />
          <button type="button" className="text-white mt-2 w-1/6 rounded-2xl self-center bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-6 py-3 text-center leading-5">Pay</button>
          
         </div>
         <div className='mt-4 flex gap-4 justify-center'>
            {/*or choose from these amounts */}
            <button className='bg-slate-800 w-1/4 p-3 cursor-pointer rounded-lg' onClick={()=>pay(1000)} >Pay $10</button>
            <button className='bg-slate-800 w-1/4 p-3 cursor-pointer  rounded-lg' onClick={()=>pay(2000)} >Pay $20</button>
            <button className='bg-slate-800 w-1/4 p-3 cursor-pointer  rounded-lg' onClick={()=>pay(3000)} >Pay $30</button>
          </div>
        </div>
      </div>
    </div>

  
   </>
  )
}

export default PaymentPage