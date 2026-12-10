"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import CartButton from "./CartButton";
import UserMenu from "./UserMenu";
import MobileMenu from "./MobileMenu";
import Container from "./Container";
import WishlistButton from "./WishlistButton";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        isScrolled
          ? "border-[#e7e1d5] bg-white/95 shadow-sm"
          : "border-white/50 bg-[#FAF7F2]/80 shadow-none"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">

          {/* ================= MOBILE ================= */}
          <div className="flex items-center lg:hidden">
            <MobileMenu />
          </div>

          {/* ================= DESKTOP LEFT ================= */}
          <div className="hidden items-center gap-8 lg:flex">
            <Logo />
            <NavLinks />
          </div>

          {/* ================= MOBILE LOGO ================= */}
          <div className="absolute left-1/2 -translate-x-1/2 lg:hidden">
            <Logo />
          </div>

          {/* ================= DESKTOP SEARCH ================= */}
          <div className="hidden flex-1 justify-center px-4 xl:flex">
            <SearchBar />
          </div>

          {/* ================= RIGHT ================= */}
          <div className="ml-auto flex items-center gap-3">

            {/* Mobile Search */}
            <div className="lg:hidden">
              <SearchBar mobile />
            </div>

            <WishlistButton />
            <CartButton />

            {/* Desktop User */}
            <div className="hidden lg:block">
              <UserMenu />
            </div>

          </div>

        </div>
      </Container>
    </header>
  );
}