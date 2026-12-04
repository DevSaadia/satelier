import HeroImage from "./components/HomePageComponents/HeroImage";
import Quote from "./components/HomePageComponents/Quote";
import BentoGrid from "./components/BentoGrid";
import { quoteData } from "./data/quoteData";
import { workImages } from "./data/workImages";

export default function Home() {
  return (
    <>
      <main className="w-full flex-1">
        <HeroImage />
        <Quote {...quoteData} />
        <BentoGrid images={workImages} columns={4} />
      </main>
    </>
  );
}
