import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <Image
        src="/images/RoyalZahralogo.png"
        alt="Royal-e-Zahra"
        width={180}
        height={60}
        priority
        className="h-12 w-auto"
      />
    </Link>
  );
}