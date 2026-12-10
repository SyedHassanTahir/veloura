"use client";

import { useEffect, useState } from "react";
import { HiOutlineBars3 } from "react-icons/hi2";
import MobileDrawer from "./MobileDrawer";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-controls="mobile-menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="rounded-lg p-2 hover:bg-gray-100"
      >
        <HiOutlineBars3 size={30} />
      </button>

      <MobileDrawer
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}