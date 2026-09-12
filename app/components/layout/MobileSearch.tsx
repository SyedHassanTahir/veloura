"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function MobileSearch() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="rounded-lg p-2 hover:bg-gray-100 transition"
      >
        <Search size={22} />
      </button>

      {open && (
        <div className="absolute left-0 top-16 w-full border-b bg-white p-4 shadow-lg animate-in fade-in slide-in-from-top-2">
          <input
            autoFocus
            placeholder="Search products..."
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
          />
        </div>
      )}
    </>
  );
}