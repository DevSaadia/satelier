import { eventsData } from "./eventsData";
import CoverGrid from "@/app/components/CoverGrid";
import PageCover from "@/app/components/PageCover";
export default function EventsPage() {
    return (
        <main className="w-full flex-1">
            <PageCover
                title="Events"
                subtitle="Smiles Memorialized."
                imageSrc='/images/pagecovers/EventsPageCover.jpg'
                imageAlt='Events cover image'
            />
            <div className="mx-auto w-full">
                <CoverGrid covers={eventsData} />
            </div>
        </main>
    );
}
