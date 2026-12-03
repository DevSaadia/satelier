import CoverGrid from '@/app/components/CoverGrid'
import { concerts } from './concertsData'
import Image from 'next/image'


const ConcertsPage = () => {
    return (
        <main className="mx-auto w-full max-w-6xl flex-1  py-12 sm:py-16 ">
            {/* <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Gallery</p>
            <h1 className="mb-8 mt-3 font-serif text-4xl sm:mb-10 sm:text-5xl">Concert Photos</h1> */}
            <Image src="/images/concerts.jpg" alt="Concert Photos" className="w-full object-cover" fill />
            <CoverGrid covers={concerts} />
        </main>
    )
}

export default ConcertsPage