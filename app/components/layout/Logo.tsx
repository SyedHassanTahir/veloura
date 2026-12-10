import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Royal Zahra home"
      className="flex items-center whitespace-nowrap"
    >
      <Image
        src="/images/RoyalZahralogo.png"
        alt=""
        width={56}
        height={56}
        className="h-10 w-10 object-contain"
      />
      <span className="ml-2 font-serif text-lg font-semibold tracking-wide text-[#171714] sm:text-xl">
        Royal Zahra
      </span>
    </Link>
  );
}