import Image from "next/image";

export type BentoGridImage = {
    src: string;
    alt: string;
    width: number;
    height: number;
};

type BentoGridProps = {
    images: BentoGridImage[];
    label?: string;
    columns?: 3 | 4;
};

export default function BentoGrid({ images, label = "Works gallery", columns = 3 }: BentoGridProps) {
    return (
        <section
            aria-label={label}
            className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:pb-20 lg:px-12 xl:px-16"
        >
            <div className={`columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5 ${columns === 4 ? "2xl:columns-4" : ""}`}>
                {images.map(({ src, alt, width, height }) => (
                    <figure
                        key={src}
                        className="group mb-4 break-inside-avoid overflow-hidden  bg-stone-100 lg:mb-5"
                    >
                        <Image
                            src={src}
                            alt={alt}
                            width={width}
                            height={height}
                            quality={90}
                            sizes={`${columns === 4 ? "(min-width: 1536px) 25vw, " : ""}(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw`}
                            className="h-auto w-full transition duration-500 group-hover:brightness-90 motion-reduce:transition-none"
                        />
                    </figure>
                ))}
            </div>
        </section>
    );
}
