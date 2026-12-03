import Image from 'next/image'

export type CoverImageProps = {
    src: string;
    alt: string;
    title: string;
    date: string;
};

const CoverImage = ({ src, alt, title, date }: CoverImageProps) => {
    return (
        <article>
            <Image
                src={src}
                alt={alt}
                width={400}
                height={300}
                className="h-auto w-full rounded-lg"
            />
            <h2 className="mt-3 text-lg font-semibold">{title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{date}</p>
        </article>
    )
}

export default CoverImage