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
            <div className="overflow-hidden rounded-lg">
                <Image
                    src={src}
                    alt={alt}
                    width={400}
                    height={300}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
                />
            </div>
            <h2 className="mt-3 text-base font-semibold transition-colors group-hover:text-stone-600 sm:text-lg">{title}</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{date}</p>
        </article>
    )
}

export default CoverImage