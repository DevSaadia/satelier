"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import navLinks from "./navLinks";

const NavBar = () => {
    const [hasScrolled, setHasScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setHasScrolled(window.scrollY > 0);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`sticky inset-x-0 top-0 z-20 -mb-20.5 flex h-20.5 items-center justify-between px-4 text-white transition-colors duration-300 sm:px-6 ${hasScrolled || isMenuOpen ? "bg-black" : "bg-transparent"}`}>
            <ul className="hidden flex-row items-center gap-6 md:flex">
                {navLinks.map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                        >
                            {link.name}
                        </a>
                    </li>
                ))}
                <li className="group relative">
                    <a href="/Photos">Photos</a>
                    <ul className="absolute left-0 top-full hidden min-w-max bg-black/95 p-2 shadow-md group-hover:block group-focus-within:block">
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
                className="order-last h-auto w-auto"
            />
            <button
                type="button"
                className="order-first flex min-h-11 min-w-11 items-center justify-center rounded-md md:hidden"
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsMenuOpen((open) => !open)}
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-6 w-6"
                >
                    {isMenuOpen ? (
                        <path d="M6 6l12 12M18 6L6 18" />
                    ) : (
                        <path d="M3 6h18M3 12h18M3 18h18" />
                    )}
                </svg>
            </button>
            {isMenuOpen && (
                <ul
                    id="mobile-navigation"
                    className="absolute left-0 right-0 top-full flex flex-col gap-5 bg-black/95 px-6 py-5 md:hidden"
                >
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="/Photos" onClick={() => setIsMenuOpen(false)}>
                            Photos
                        </a>
                        <ul className="mt-3 border-l border-white/40 pl-4">
                            <li>
                                <a href="/Photos/Concerts" onClick={() => setIsMenuOpen(false)}>
                                    Concerts
                                </a>
                            </li>
                        </ul>
                    </li>
                </ul>
            )}
        </nav>

    )
}

export default NavBar