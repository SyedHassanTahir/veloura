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
    name: "Categories",
    href: "/categories",
  },
  {
    name: "Custom Gifts",
    href: "/shop?giftType=Customized%20Gifts",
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
    <nav className="hidden items-center gap-4 xl:gap-5 md:flex">
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className="whitespace-nowrap text-sm font-medium text-[#38352e] transition-colors duration-300 hover:text-[#9b7c2d]"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}