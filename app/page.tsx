import HeroImage from "./components/HomePageComponents/HeroImage";
import Quote from "./components/HomePageComponents/Quote";
import BentoGrid from "./components/BentoGrid";
import { quoteData } from "./data/quoteData";

export default function Home() {
  return (
    <>
      <main className="w-full flex-1">
        <HeroImage />
        <Quote {...quoteData} />
        <BentoGrid />
      </main>
    </>
  );
}
