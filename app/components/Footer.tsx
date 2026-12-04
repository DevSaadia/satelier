import SocialIcons from "./SocialIcons";

const Footer = () => {
    return (
        <footer className="flex w-full flex-col items-center justify-between gap-5 bg-zinc-800 px-5 py-7 text-center text-white sm:flex-row sm:px-8 sm:py-8 sm:text-left lg:px-12 xl:px-16 2xl:px-20">
            <div>
                <p className="text-sm sm:text-base">© 2026 Satelier</p>
                <SocialIcons />
                {/* <p className="text-sm sm:text-sm">Website made with ❤️</p> */}
            </div>
            <a
                href="https://satelier.mypixieset.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center border border-white/80 px-6 py-2 text-xs font-medium tracking-[0.16em] hover:bg-white hover:text-stone-900 sm:px-8"
            >
                CONNECT WITH ME
            </a>
        </footer>
    );
};

export default Footer;