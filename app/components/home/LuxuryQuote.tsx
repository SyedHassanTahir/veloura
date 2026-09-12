export default function LuxuryQuote() {
    return (
        <section className="relative overflow-hidden bg-[#111827] py-16">

            {/* Soft Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-64 w-64 rounded-full bg-white/5 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-4xl px-6 text-center">

                <p className="text-xs font-semibold uppercase tracking-[0.5em] text-gray-400">
                    OUR PHILOSOPHY
                </p>

                <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">
                    Elegance is Timeless.
                    <br />
                    Luxury is Royal Zahra.
                </h2>

                <div className="mx-auto mt-8 h-px w-20 bg-white/30" />

                <p className="mt-6 text-base text-gray-400 md:text-lg">
                    Every detail reflects our passion
                    for timeless luxury.
                </p>

            </div>

        </section>
    );
}