import React from 'react'

export type quoteProps = {
    quote: string;
    author: string;
}

const Quote = (props: quoteProps) => {
    return (
        <div className="flex flex-col items-center justify-center text-center w-full py-20 ">
            <h1 className="font-serif text-4xl font-normal sm:text-5xl">{props.quote}</h1>
            <p className="text-lg font-semibold">{props.author}</p>
        </div>
    )
}

export default Quote