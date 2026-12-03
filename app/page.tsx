import Image from "next/image";
import HeroImage from "./components/HomePageComponents/HeroImage";
import Quote from "./components/HomePageComponents/Quote";
import { quoteData } from "./data/quoteData";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between  bg-white dark:bg-black sm:items-start">
        <HeroImage />
        <Quote {...quoteData} />
      </main>
    </div>
  );
}
