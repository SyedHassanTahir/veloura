import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex items-center text-sm text-gray-500">

        <Link
          href="/"
          className="hover:text-black transition"
        >
          Home
        </Link>

        <ChevronRight className="w-4 h-4 mx-2" />

        <span className="text-black font-medium">
          Shop
        </span>

      </div>
    </section>
  );
}