export default function Newsletter() {
  return (
    <section className="bg-[#F8F5F2] py-24">
      <div className="mx-auto max-w-5xl px-6">

        <div className="rounded-[40px] bg-white p-10 shadow-lg md:p-16">

          {/* Small Heading */}

          <p className="text-center text-sm font-semibold uppercase tracking-[0.4em] text-gray-500">
            JOIN THE Royal Zahra CIRCLE
          </p>

          {/* Main Heading */}

          <h2 className="mt-5 text-center text-[2rem] font-bold leading-[1.2] text-gray-900 sm:text-[2.4rem] md:text-5xl">
            Stay Connected with Royal Zahra
          </h2>

          {/* Description */}

          <p className="mt-6 max-w-xl text-left text-base leading-8 text-gray-500 md:mx-auto md:text-center md:text-lg">
            Be the first to discover exclusive collections,
            premium launches and members-only offers.
            Experience luxury before everyone else.
          </p>

          {/* Email */}

          <div className="mt-12 flex w-full flex-col gap-5 md:mx-auto md:max-w-2xl md:flex-row">

            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 rounded-full border border-gray-300 px-8 py-5 text-lg outline-none transition-all duration-300 focus:border-black focus:ring-2 focus:ring-black/10"
            />

            <button className="rounded-full bg-black px-10 py-5 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800 hover:shadow-xl">
              Join Now
            </button>

          </div>

          {/* Bottom Text */}

          <p className="mt-8 text-center text-sm text-gray-400">
            We respect your privacy. No spam. Only elegance.
          </p>

        </div>

      </div>
    </section>
  );
}