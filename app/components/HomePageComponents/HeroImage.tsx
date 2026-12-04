import Image from "next/image";

const HeroImage = () => {
    return (
        <section className="relative h-[82svh] min-h-[32rem] max-h-[60rem] w-full md:h-screen">
            <Image
                src="/images/hero_image.jpg"
                alt="Hero"
                fill
                preload
                quality={90}
                sizes="100vw"
                className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            <h1 className="absolute left-5 top-28 z-10 max-w-3xl px-2 text-left font-serif text-3xl leading-tight text-gray-300 italic sm:left-8 sm:top-32 sm:text-4xl md:left-12 md:text-6xl xl:left-20">
                Photographs that let you relive the moment.
            </h1>
            <p className="absolute bottom-8 right-[15%] z-10 max-w-sm text-left font-sans text-lg leading-relaxed text-gray-300 sm:bottom-12 sm:right-[18%] sm:max-w-md sm:text-xl md:bottom-16 md:right-[20%] md:max-w-lg md:text-2xl">
                Dreamy editorial feels that transport you back to the special times.
            </p>
        </section>
    )
}

export default HeroImage