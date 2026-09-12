"use client";

import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

type SearchBarProps = {
  mobile?: boolean;
};

export default function SearchBar({
  mobile = false,
}: SearchBarProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const router = useRouter();

  const handleSearch = () => {
    if (!query.trim()) return;

    router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
  };

  // ================= MOBILE =================

  if (mobile) {
    return (
      <div className="relative">

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 transition hover:bg-gray-100"
        >
          {open ? <X size={20} /> : <FaSearch size={18} />}
        </button>

        {open && (
          <div className="absolute right-0 top-12 z-[999] w-72 rounded-xl border bg-white p-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">

            <div className="relative">

              <FaSearch
                onClick={handleSearch}
                className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
              />

              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="Search products..."
                className="w-full rounded-full border border-gray-300 py-2 pl-10 pr-4 outline-none focus:border-black"
              />

            </div>

          </div>
        )}

      </div>
    );
  }

  // ================= DESKTOP =================

  return (
    <div className="relative w-full max-w-lg">

      <FaSearch
        onClick={handleSearch}
        className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
      />

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        placeholder="Search products..."
        className="w-full rounded-full border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-black focus:ring-2 focus:ring-black"
      />

    </div>
  );
}