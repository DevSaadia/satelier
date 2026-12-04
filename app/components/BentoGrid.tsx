import Image from "next/image";

const workImages = [
    { src: "/images/worksgallery/works1.jpg", width: 3449, height: 4311 },
    { src: "/images/worksgallery/works2.jpg", width: 4672, height: 7008 },
    { src: "/images/worksgallery/works3.jpg", width: 2463, height: 3284 },
    { src: "/images/worksgallery/works4.jpg", width: 4394, height: 5492 },
    { src: "/images/worksgallery/works5.jpg", width: 4000, height: 5000 },
    { src: "/images/worksgallery/works6.jpg", width: 2480, height: 3720 },
    { src: "/images/worksgallery/works7.jpg", width: 3655, height: 5482 },
    { src: "/images/worksgallery/works8.jpg", width: 3661, height: 5492 },
    { src: "/images/worksgallery/works9.jpg", width: 3918, height: 4898 },
    { src: "/images/worksgallery/works10.jpg", width: 2552, height: 3403 },
    { src: "/images/worksgallery/works11.jpg", width: 2290, height: 3053 },
    { src: "/images/worksgallery/works12.jpg", width: 2570, height: 3427 },
    { src: "/images/worksgallery/works13.jpg", width: 3072, height: 3840 },
    { src: "/images/worksgallery/works14.jpg", width: 2364, height: 2955 },
    { src: "/images/worksgallery/works15.jpg", width: 3512, height: 4390 },
    { src: "/images/worksgallery/works16.jpg", width: 4331, height: 5414 },
    { src: "/images/worksgallery/works17.jpg", width: 4672, height: 5840 },
    { src: "/images/worksgallery/works18.jpg", width: 4060, height: 5075 },
    { src: "/images/worksgallery/works19.jpg", width: 4621, height: 5776 },
    { src: "/images/worksgallery/works20.jpg", width: 4660, height: 5825 },
    { src: "/images/worksgallery/works21.jpg", width: 4592, height: 5740 },
    { src: "/images/worksgallery/works22.jpg", width: 4672, height: 5840 },
    { src: "/images/worksgallery/works23.jpg", width: 2535, height: 3169 },
    { src: "/images/worksgallery/works24.jpg", width: 2296, height: 2870 },
    { src: "/images/worksgallery/works25.jpg", width: 3032, height: 4043 },
    { src: "/images/worksgallery/works26.jpg", width: 2670, height: 3560 },
    { src: "/images/worksgallery/works27.jpg", width: 6764, height: 4509 },
    { src: "/images/worksgallery/works28.jpg", width: 3553, height: 2369 },
    { src: "/images/worksgallery/works29.jpg", width: 1900, height: 2533 },
    { src: "/images/worksgallery/works30.jpg", width: 2976, height: 3968 },
    { src: "/images/worksgallery/works31.jpg", width: 2957, height: 3696 },
    { src: "/images/worksgallery/works32.jpg", width: 3486, height: 4358 },
    { src: "/images/worksgallery/works33.jpg", width: 4009, height: 5011 },
    { src: "/images/worksgallery/works34.jpg", width: 4672, height: 5840 },
    { src: "/images/worksgallery/works35.jpg", width: 4672, height: 5840 },
    { src: "/images/worksgallery/works36.jpg", width: 4185, height: 5231 },
    { src: "/images/worksgallery/works37.jpg", width: 1856, height: 2474 },
];

export default function BentoGrid() {
    return (
        <section
            aria-label="Works gallery"
            className="mx-auto w-full max-w-[1600px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 xl:px-16"
        >
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
                {workImages.map(({ src, width, height }, index) => (
                    <figure
                        key={src}
                        className="group mb-4 break-inside-avoid overflow-hidden rounded-sm bg-stone-100 lg:mb-5"
                    >
                        <Image
                            src={src}
                            alt={`Portfolio photograph ${index + 1}`}
                            width={width}
                            height={height}
                            quality={90}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="h-auto w-full transition duration-500 group-hover:brightness-90 motion-reduce:transition-none"
                        />
                    </figure>
                ))}
            </div>
        </section>
    );
}
