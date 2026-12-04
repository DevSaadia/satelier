const SocialIcons = () => {
    return (
        <div className="flex items-center">
            <a
                href="https://instagram.com/creativelysaadia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-sm p-2 text-white/90 transition-colors duration-300 ease-in-out hover:text-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
            </a>
            <a
                href="https://www.youtube.com/@CreativelySaadia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="rounded-sm p-2 text-white/90 transition-colors duration-300 ease-in-out hover:text-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                >
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
            </a>
        </div>
    );
};

export default SocialIcons;
