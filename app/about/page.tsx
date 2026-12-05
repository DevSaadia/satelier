import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#f3efe3] px-6 py-20 sm:px-10 lg:px-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[25%] right-0 z-0 opacity-20">
                <Image
                    src="/images/worksgallery/works24.jpg"
                    alt=""
                    fill
                    sizes="75vw"
                    className="object-cover object-right"
                />
            </div>
            <section className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
                <Image
                    src="/images/worksgallery/works3.jpg"
                    width={600}
                    height={800}
                    alt="Orange kitten looking toward the camera"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full max-w-md justify-self-center object-cover shadow-[0_16px_40px_rgba(0,0,0,0.3)]"
                />
                <div className="flex flex-col items-start gap-5">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-600">
                        Photography &amp; film
                    </p>
                    <h1 className="font-serif text-4xl italic text-black sm:text-5xl">
                        About Sateliér
                    </h1>
                    <p className="max-w-xl text-lg leading-relaxed text-gray-700">
                        Satelier is a photography and film portfolio by Saadia Shahid,
                        centered on photographs that let you relive the moment. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.

                    </p>
                </div>
            </section>
        </main>
    );
}
