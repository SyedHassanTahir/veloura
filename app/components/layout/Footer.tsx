import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#F5F2EE] border-t border-gray-200">

      <div className="mx-auto max-w-4xl px-6 py-8">

        {/* Logo */}

        <div className="flex justify-center">

          <Image
            src="/images/RoyalZahralogo.png"
            alt="Royal-e-Zahra"
            width={170}
            height={55}
            className="h-auto w-auto"
            priority
          />

        </div>

        {/* Slogan */}

        <p className="mt-4 text-center text-lg leading-8 text-gray-600">
          Elegance is Timeless.
          <br />
          Luxury is Royal Zahra.
        </p>

        {/* Divider */}

        <div className="my-8 h-px bg-gray-300" />

        {/* Navigation */}

        <div className="flex flex-wrap justify-center gap-8 text-[17px] font-medium">

          <Link
            href="/shop"
            className="text-gray-700 transition hover:text-[#C8A45D]"
          >
            Shop
          </Link>

          <Link
            href="/categories"
            className="text-gray-700 transition hover:text-[#C8A45D]"
          >
            Categories
          </Link>

          <Link
            href="/about"
            className="text-gray-700 transition hover:text-[#C8A45D]"
          >
            Our Story
          </Link>

          <Link
            href="/contact"
            className="text-gray-700 transition hover:text-[#C8A45D]"
          >
            Contact
          </Link>

        </div>

        {/* Social */}

        <div className="mt-10 flex justify-center gap-5">

          <a
            href="#"
            className="rounded-full border border-gray-300 p-3 text-gray-700 transition-all duration-300 hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-white"
          >
            <FaInstagram size={18} />
          </a>

          <a
            href="#"
            className="rounded-full border border-gray-300 p-3 text-gray-700 transition-all duration-300 hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-white"
          >
            <FaFacebookF size={18} />
          </a>

          <a
            href="#"
            className="rounded-full border border-gray-300 p-3 text-gray-700 transition-all duration-300 hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-white"
          >
            <FaTiktok size={18} />
          </a>

        </div>

        {/* Bottom */}

        <div className="mt-8 border-t border-gray-300 pt-4">

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Royal Zahra. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}