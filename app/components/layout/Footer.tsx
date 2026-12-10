import Image from "next/image";
import Link from "next/link";

const footerGroups = [
  {
    title: "Discover",
    links: [
      { label: "Shop all gifts", href: "/shop" },
      { label: "Gift categories", href: "/categories" },
      { label: "Create a gift", href: "/shop?giftType=Customized%20Gifts" },
      { label: "Our story", href: "/about" },
    ],
  },
  {
    title: "Gift by moment",
    links: [
      { label: "Birthday", href: "/shop?occasion=Birthday" },
      { label: "Anniversary", href: "/shop?occasion=Anniversary" },
      { label: "Wedding", href: "/shop?occasion=Wedding" },
      { label: "Baby shower", href: "/shop?occasion=Baby%20Shower" },
    ],
  },
  {
    title: "Customer care",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "My account", href: "/account" },
      { label: "My orders", href: "/account/orders" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1b1915] text-[#f7f4ed]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.3fr_2fr] md:gap-16 md:pb-12">
          <div>
            <Link
              href="/"
              aria-label="Royal Zahra home"
              className="inline-flex items-center gap-3"
            >
            <Image
              src="/images/RoyalZahralogo.png"
              alt=""
              width={52}
              height={52}
              className="h-11 w-11 object-contain"
            />
            <span className="font-serif text-2xl font-semibold text-white">
              Royal Zahra
            </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Beautifully chosen gifts for the moments that deserve a little
              more care. Thoughtful from the first look to the unboxing.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex text-sm font-semibold text-[#C8A45D] transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A45D]"
            >
              Need help choosing? Get in touch
            </Link>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A45D]">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A45D]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Royal Zahra. All rights reserved.</p>
          <p>Thoughtful gifting, beautifully done.</p>
        </div>
      </div>
    </footer>
  );
}