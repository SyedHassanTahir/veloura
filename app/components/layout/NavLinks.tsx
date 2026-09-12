import Link from "next/link";

const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Shop",
    href: "/shop",
  },
  {
    name: "Collections",
    href: "/collections",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function NavLinks() {
  return (
    <nav className="hidden md:flex items-center gap-7">
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className="text-[15px] font-medium text-gray-700 transition-all duration-300 hover:text-black"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}