import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center flex-col text-white items-center gap-4 h-[44vh] ">
      <div className="font-bold text-3xl ">Buy me a Chai</div>
      
        <p>
          A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
        </p>
        <div>
        <button type="button" className="text-white mx-1 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Start Here</button>

        <button type="button" className="text-white mx-1 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Read more</button>
      </div>
    </div>
  );
}
