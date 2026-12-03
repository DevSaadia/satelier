import CoverGrid from '@/app/components/CoverGrid'
import React from 'react'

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

const page = () => {
    return (
        <main className="mx-auto w-full max-w-6xl px-6 py-12">
            <h1 className="mb-8 text-3xl font-bold">Concert Photos</h1>
            <CoverGrid covers={concerts} />
        </main>
    )
}

export default page