import React from 'react'

type Props = {}

const Footer = (props: Props) => {
    return (
        <main className="flex flex-row justify-between w-full px-6 py-8 text-white bg-stone-700">
            <p>© 2026 Satelier</p>
            <button className="rounded-none outline py-2 px-8 hover:cursor-pointer transition hover:bg-white hover:text-black duration-300 ease-in-out">CONNECT WITH ME!</button>
        </main>
    )
}

export default Footer