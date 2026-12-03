import CoverImage, { type CoverImageProps } from './CoverImage'

type CoverGridProps = {
    covers: CoverImageProps[];
}

const CoverGrid = ({ covers }: CoverGridProps) => {
    return (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-y-12">
            {covers.map((cover) => (
                <CoverImage
                    key={`${cover.title}-${cover.date}`}
                    {...cover}
                />
            ))}
        </div>
    )
}

export default CoverGrid