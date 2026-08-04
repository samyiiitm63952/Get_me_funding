import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: 'Home | Get Me A Funding',
  description: 'A crowdfunding platform for creators. Get funded by your fans and followers.',
};

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col text-white items-center gap-4 min-h-[44vh] px-4 py-10 text-center">
        <div className="font-bold flex gap-2 text-2xl sm:text-4xl md:text-5xl justify-center items-center">Buy me a Chai <span><img src="/tea.gif" className="iteminv" width={80} /></span>
        </div>

        <p className="text-sm sm:text-base px-2">
          A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
        </p>
        <div className="flex gap-2 flex-wrap justify-center">
          <Link href={'/login'}>
            <button type="button" className="text-white mx-1 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Start Here</button>
          </Link>
          <Link href="/about">
            <button type="button" className="text-white mx-1 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Read more</button></Link>
        </div>

      </div>
      <div className="bg-white h-1 opacity-10 ">
      </div>
      <div className="text-white container my-8 mx-auto px-4">
        <h1 className="text-2xl md:text-3xl font-bold text-center my-10 md:my-14">Your Fans can buy you a Coffee</h1>
        <div className="flex flex-col sm:flex-row gap-8 justify-around items-center">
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

      <div className="text-white flex flex-col justify-center container items-center pb-8 mx-auto px-4">
        <h1 className="text-2xl md:text-3xl font-bold text-center my-10 md:my-14">Learn more about us</h1>
        <div className="w-full max-w-2xl aspect-video">
          <iframe className="w-full h-full" src="https://www.youtube.com/embed/CXJJDxg7Mos?si=S1ZbxOKFQ_u45nUi&amp;controls=0" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>
    </>
  );
}
