export type quoteProps = {
    quote: string;
    author: string;
}

const Quote = (props: quoteProps) => {
    return (
        <section className="flex w-full flex-col items-center justify-center px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-20 2xl:px-28 bg-zinc-900">
            <blockquote className="max-w-4xl font-serif text-3xl font-normal leading-snug sm:text-4xl lg:text-5xl italic">
                "{props.quote}"
            </blockquote>
            <p className="mt-5 text-sm font-semibold tracking-wide sm:text-base">{props.author}</p>
        </section>
    )
}

export default Quote