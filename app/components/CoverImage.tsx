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
            <div className="relative overflow-hidden">
                <Image
                    src={src}
                    alt={alt}
                    width={400}
                    height={300}
                    quality={90}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="block aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-18 pb-16 pt-16 text-white ">
                    <h1 className="min-w-0 font-serif  font-semibold italic leading-tight text-2xl">{title}</h1>
                    <p className="shrink-0 text-right text-xs sm:text-sm">{date}</p>
                </div>
            </div>
        </article>
    )
}

export default CoverImage