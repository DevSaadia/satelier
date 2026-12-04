import Image from 'next/image'

type PageCoverProps = {
    title: string;
    subtitle: string;
    imageSrc: string;
    imageAlt: string;
}

const PageCover = ({ title, subtitle, imageSrc, imageAlt }: PageCoverProps) => {
    return (
        <section className="relative flex  h-screen w-full items-center justify-center overflow-hidden text-center text-white ">
            <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                preload
                quality={90}
                sizes="100vw"
                className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 flex max-w-4xl flex-col items-center gap-3 sm:gap-5">
                <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] sm:text-base">
                    {title}
                </p>
                <h1 className="font-serif text-4xl leading-tight sm:text-5xl italic md:text-6xl lg:text-7xl">
                    {subtitle}
                </h1>
            </div>
        </section>
    )
}

export default PageCover