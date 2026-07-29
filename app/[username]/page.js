import React from 'react'

const Username = async ({ params }) => {
  const resolvedParams = await params;
  return (<>
    <div className='cover w-full bg-red-200 relative'>
      <img className='object-cover w-full h-[350]' src="/cover.avif" alt="" />
      <div className="pfp absolute bottom-[-34%] right-[43.5%]">
        <img className='w-[240px] h-[240px] object-cover rounded-full' src="https://static.vecteezy.com/system/resources/thumbnails/050/393/628/small/cute-curious-gray-and-white-kitten-in-a-long-shot-photo.jpg" alt="" />
      </div>

    </div>
    <div className="info flex flex-col gap-2 justify-center items-center my-[132px]">
      <div className='font-bold text-3xl'>@{resolvedParams.username}</div>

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
          <input type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Name' />
          <input type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Message' />
          <input type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Amount' />
          <button type="button" className="text-white mt-2 w-1/6 rounded-2xl self-center bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-6 py-3 text-center leading-5">Pay</button>
          
         </div>
         <div className='mt-4 flex gap-4 justify-center'>
            {/*or choose from these amounts */}
            <button className='bg-slate-800 w-1/4 p-3 cursor-pointer rounded-lg'>Pay $10</button>
            <button className='bg-slate-800 w-1/4 p-3 cursor-pointer  rounded-lg'>Pay $20</button>
            <button className='bg-slate-800 w-1/4 p-3 cursor-pointer  rounded-lg'>Pay $30</button>
          </div>
        </div>
      </div>
    </div>
  </>

  )
}

export default Username