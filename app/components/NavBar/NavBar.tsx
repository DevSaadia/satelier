"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import navLinks from "./navLinks";

const NavBar = () => {
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setHasScrolled(window.scrollY > 0);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`sticky inset-x-0 top-0 z-20 -mb-20.5 flex h-20.5 items-center justify-between px-6 text-white transition-colors duration-300 ${hasScrolled ? "bg-black" : "bg-transparent"}`}>
            <ul className="flex flex-row gap-6">
                {navLinks.map((link) => (
                    <li key={link.href}>
                        <a href={link.href}>{link.name}</a>
                    </li>
                ))}
                <li className="group relative">
                    <a href="/Photos">Photos</a>
                    <ul className="absolute left-0 top-full hidden min-w-max bg-transparent p-2 shadow-md group-hover:block group-focus-within:block">
                        <li>
                            <a href="/Photos/Concerts">Concerts</a>
                        </li>
                    </ul>
                </li>
            </ul>
            <Image
                src="/images/seen.png"
                alt="Logo"
                width={50}
                height={50}
                className="h-auto w-auto"
            />
        </nav>

    )
}

export default NavBar