import CoverImage, { type CoverImageProps } from './CoverImage'

type CoverGridProps = {
    covers: CoverImageProps[];
}

const CoverGrid = ({ covers }: CoverGridProps) => {
    return (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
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