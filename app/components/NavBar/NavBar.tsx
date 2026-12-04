"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import navLinks from "./navLinks";

const NavBar = () => {
    const pathname = usePathname();
    const isHomePage = pathname === "/";
    const hasPageCover = [
        "/films",
        "/photos/concerts",
        "/photos/events",
        "/photos/weddings",
    ].includes(pathname);
    const [hasScrolled, setHasScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isPhotosOpen, setIsPhotosOpen] = useState(false);
    const hasDarkBackground = hasScrolled || isMenuOpen;
    const hasLightText = hasDarkBackground || isHomePage || hasPageCover;

    useEffect(() => {
        const handleScroll = () => setHasScrolled(window.scrollY > 0);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`sticky inset-x-0 top-0 z-20 ${isHomePage || hasPageCover ? "-mb-20.5" : ""} flex h-20.5 items-center justify-between px-4 transition-colors delay-150 duration-300 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 ${hasLightText ? "text-white" : "text-stone-900"} ${hasDarkBackground ? "bg-black/95 backdrop-blur-md" : "bg-transparent"}`}>
            <ul className="hidden flex-row items-center gap-6 md:flex lg:gap-9">
                {navLinks.map((item) => (
                    <li
                        key={item.name}
                        className={"items" in item ? "group relative" : undefined}
                        onPointerEnter={(event) => {
                            if ("items" in item && event.pointerType === "mouse") {
                                setIsPhotosOpen(true);
                            }
                        }}
                        onPointerLeave={(event) => {
                            if ("items" in item && event.pointerType === "mouse") {
                                setIsPhotosOpen(false);
                            }
                        }}
                        onKeyDown={(event) => {
                            if ("items" in item && event.key === "Escape") {
                                setIsPhotosOpen(false);
                            }
                        }}
                    >
                        {"items" in item ? (
                            <>
                                <button
                                    type="button"
                                    aria-expanded={isPhotosOpen}
                                    aria-controls="photos-dropdown"
                                    onClick={() => setIsPhotosOpen((open) => !open)}
                                    className="rounded-sm py-2 hover:opacity-70"
                                >
                                    {item.name}
                                </button>
                                <ul
                                    id="photos-dropdown"
                                    className={`absolute left-0 top-full min-w-max bg-black/95 p-2 shadow-md transition duration-200 ${
                                        isPhotosOpen
                                            ? "visible translate-y-0 opacity-100"
                                            : "invisible translate-y-2 opacity-0"
                                    }`}
                                >
                                    {item.items.map((child) => (
                                        <li key={child.href}>
                                            <a
                                                href={child.href}
                                                onClick={() => setIsPhotosOpen(false)}
                                                className="block rounded-sm px-3 py-2 hover:bg-white/10"
                                            >
                                                {child.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <a
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external ? "noopener noreferrer" : undefined}
                                className="rounded-sm py-2 hover:opacity-70"
                            >
                                {item.name}
                            </a>
                        )}
                    </li>
                ))}
            </ul>
            <Image
                src="/images/seen.png"
                alt="Logo"
                width={50}
                height={50}
                className="order-last h-auto w-10 sm:w-12"
            />
            <button
                type="button"
                className="order-first flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-white/10 active:scale-95 md:hidden"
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
                    className="absolute left-0 right-0 top-full flex flex-col gap-5 bg-black/95 px-5 py-5 shadow-lg backdrop-blur-md sm:px-6 md:hidden"
                >
                    {navLinks.map((item) => (
                        <li key={item.name}>
                            {"items" in item ? (
                                <>
                                    <span className="inline-block py-1">{item.name}</span>
                                    <ul className="mt-3 border-l border-white/40 pl-4">
                                        {item.items.map((child) => (
                                            <li key={child.href}>
                                                <a href={child.href} onClick={() => setIsMenuOpen(false)} className="inline-block py-1 text-white/80 hover:text-white">
                                                    {child.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <a
                                    href={item.href}
                                    target={item.external ? "_blank" : undefined}
                                    rel={item.external ? "noopener noreferrer" : undefined}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="inline-block py-1 hover:text-white/70"
                                >
                                    {item.name}
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </nav>

    )
}

export default NavBar