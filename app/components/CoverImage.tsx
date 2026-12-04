import Image from 'next/image'

export type CoverImageProps = {
    src: string;
    alt: string;
    title: string;
    date: string;
};

const CoverImage = ({ src, alt, title, date }: CoverImageProps) => {
    return (
        <article className="group">
            <div className="relative aspect-[2/1] overflow-hidden">
                <Image
                    src={src}
                    alt={alt}
                    fill
                    quality={90}
                    sizes="100vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
                />
                <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 items-start gap-2 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-18 pb-16 pt-16 text-white sm:grid-cols-2 sm:gap-4">
                    <h1 className="min-w-0 font-serif font-semibold italic leading-tight text-xl sm:text-4xl">{title}</h1>
                    <p className="text-left text-sm sm:text-lg">{date}</p>
                </div>
            </div>
        </article>
    )
}

export default CoverImage