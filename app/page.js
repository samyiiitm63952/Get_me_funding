import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: 'Home | Get Me A Funding',
  description: 'A crowdfunding platform for creators. Get funded by your fans and followers.',
};

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col text-white items-center gap-4 h-[44vh] ">
        <div className="font-bold  flex md:gap-2 md:text-5xl justify-center gap-6 items-center text-xl">Buy me a Chai <span><img src="/tea.gif" className="iteminv" width={80} /></span>
        </div>

        <p>
          A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
        </p>
        <div>
          <Link href={'/login'}>
            <button type="button" className="text-white mx-1 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Start Here</button>
          </Link>
          <Link href="/about">
            <button type="button" className="text-white mx-1 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Read more</button></Link>
        </div>

      </div>
      <div className="bg-white h-1 opacity-10 ">
      </div>
      <div className="text-white container my-8 mx-auto">
        <h1 className="text-3xl font-bold text-center my-14">Your Fans can buy you a Coffee</h1>
        <div className="flex gap-5 justify-around">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2" width={80} src="/man.gif" />
            <p className="font-bold " >Your Fans want to help</p>
            <p className="text-center">Your fans are available for you to help you</p>
          </div>


          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2" width={80} src="/coin.gif" />
            <p className="font-bold " >Your Fans want to help</p>
            <p className="text-center">Your fans are available for you to help you</p>
          </div>

          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2" width={80} src="/group.gif" />
            <p className="font-bold " >Your Fans want to help</p>
            <p className="text-center">Your fans are available for you to help you</p>
          </div>



        </div>
      </div>
      <div className="bg-white h-1 opacity-10 ">
      </div>

      <div className="text-white flex flex-col justify-center container items-center pb-8 mx-auto">
        <h1 className="text-3xl font-bold text-center my-14">Learn more about us</h1>
        <iframe width="560" height="315" src="https://www.youtube.com/embed/CXJJDxg7Mos?si=S1ZbxOKFQ_u45nUi&amp;controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>



      </div>
    </>
  );
}
