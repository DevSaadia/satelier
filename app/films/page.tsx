
export default function FilmsPage() {
    return (
        <main className="flex min-h-[60vh] w-full flex-col items-center justify-center bg-black px-4 py-10 text-white sm:px-8 sm:py-14 lg:px-12">
            <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-lg bg-black shadow-xl">
                <iframe
                    className="h-full w-full"
                    src="https://www.youtube.com/embed/ZhKyUStrbjU?si=OQmBDUUq4Ot8zrJG"
                    title="Fall Through My Eyes video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            </div>
        </main>
    )
}