import type { Metadata } from 'next'
import CoverGrid from '@/app/components/CoverGrid'
import { concerts } from '@/app/photos/concerts/concertsData'
import PageCover from '@/app/components/PageCover'

export const metadata: Metadata = {
    title: 'Concert Photography by Satelier',
    openGraph: {
        title: 'Concert Photography by Satelier',
        type: 'website',
    },
}

const ConcertsPage = () => {
    return (
        <main className="w-full flex-1">
            <PageCover
                title="Concerts"
                subtitle="Stills in Rhythm."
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