import CoverGrid from '@/app/components/CoverGrid'

const concerts = [
    {
        src: '/globe.svg',
        alt: 'Concert at The Grand Hall',
        title: 'The Grand Hall',
        date: 'March 2025',
    },
    {
        src: '/window.svg',
        alt: 'Concert at Riverside Arena',
        title: 'Riverside Arena',
        date: 'June 2025',
    },
    {
        src: '/file.svg',
        alt: 'Concert at Sunset Theatre',
        title: 'Sunset Theatre',
        date: 'September 2025',
    },
]

const ConcertsPage = () => {
    return (
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8 sm:py-16 lg:px-10 xl:px-16 2xl:px-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Gallery</p>
            <h1 className="mb-8 mt-3 font-serif text-4xl sm:mb-10 sm:text-5xl">Concert Photos</h1>
            <CoverGrid covers={concerts} />
        </main>
    )
}

export default ConcertsPage