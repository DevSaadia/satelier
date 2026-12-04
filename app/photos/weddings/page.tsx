import PageCover from "@/app/components/PageCover";
import BentoGrid from "@/app/components/BentoGrid";
import { weddingImages } from "./weddingImages";

export default function WeddingsPage() {
    return (
        <main className="w-full flex-1">
            <PageCover
                title="Weddings"
                subtitle="And We Created you in Pairs. (78:8)"
                imageSrc='/images/pagecovers/WeddingsPageCover.jpg'
                imageAlt='Weddings cover image'
            />
            <BentoGrid images={weddingImages} label="Wedding gallery" />
        </main>
    );
}
