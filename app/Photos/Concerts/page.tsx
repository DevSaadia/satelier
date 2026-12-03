import CoverGrid from '@/app/components/CoverGrid'
import { concerts } from './concertsData'
import PageCover from '@/app/components/PageCover'

const ConcertsPage = () => {
    return (
        <main className="w-full flex-1">
            <PageCover
                title="Concerts"
                subtitle="Live music, unforgettable moments"
                imageSrc='/images/pagecovers/ConcertPageCover.jpg'
                imageAlt='Concerts cover image'
            />
            <div className="mx-auto w-full">
                <CoverGrid covers={concerts} />
            </div>
        </main>
    )
}

export default ConcertsPage