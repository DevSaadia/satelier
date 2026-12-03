import Image from "next/image";

const HeroImage = () => {
    return (
        <section className="relative h-screen w-full">
            <Image
                src="/images/hero_image.jpg"
                alt="Hero"
                fill
                className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            <h4 className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center font-serif text-5xl text-white md:text-7xl italic">
                Photographs that let you relive the moment.
            </h4>
        </section>
    )
}

export default HeroImage