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
            <h1 className="absolute inset-0 z-10 mx-auto flex max-w-5xl items-center justify-center px-5 text-center font-serif text-4xl leading-tight text-white italic sm:px-8 sm:text-5xl md:px-12 md:text-7xl xl:px-20">
                Photographs that let you relive the moment.
            </h1>
        </section>
    )
}

export default HeroImage