import CoverImage, { type CoverImageProps } from './CoverImage'

type CoverGridProps = {
    covers: CoverImageProps[];
}

const CoverGrid = ({ covers }: CoverGridProps) => {
    return (
        <div className="grid grid-cols-1">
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