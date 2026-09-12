"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { FaUser } from "react-icons/fa";
import { useState } from "react";

export default function UserMenu() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  if (status === "loading") {
    return null;
  }

  if (!session) {
    return (
      <Link
        href="/login"
        className="
        flex
        items-center
        gap-2
        rounded-full
        bg-black
        px-5
        py-3
        transition
        hover:bg-gray-900
        "
      >
        <FaUser className="text-white" />

        <span className="font-semibold text-white">
          Login
        </span>
      </Link>
    );
  }


  return (
    <div className="relative">

      {/* User Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
        flex
        items-center
        gap-2
        rounded-full
        bg-black
        px-5
        py-3
        text-white
        "
      >
        <FaUser />

        <span className="font-semibold">
          {session.user?.name}
        </span>
      </button>


      {/* Dropdown */}
      {open && (

        <div
          className="
          absolute
          right-0
          mt-3
          w-64
          overflow-hidden
          rounded-2xl
          border
          bg-white
          shadow-xl
          "
        >


          {/* User Info */}
          <div className="border-b p-5">

            <p className="font-semibold text-gray-900">
              {session.user?.name}
            </p>


            <p className="mt-1 text-sm text-gray-500">
              {session.user?.email}
            </p>

          </div>



          {/* Menu Items */}
          <div className="flex flex-col p-3">


            {/* View Account */}
          <Link
  href="/account"
  className="
    block
    relative
    z-50
    mb-2
    rounded-xl
    bg-black
    px-4
    py-3
    text-center
    font-semibold
    !text-white
    hover:bg-[#C8A45D]
  "
>
  View My Account
</Link>


            <Link
              href="/account/profile"
              className="
              rounded-lg
              px-4
              py-3
              text-gray-800
              transition
              hover:bg-gray-100
              "
            >
              My Profile
            </Link>



            <Link
              href="/account/orders"
              className="
              rounded-lg
              px-4
              py-3
              text-gray-800
              transition
              hover:bg-gray-100
              "
            >
              My Orders
            </Link>



            <Link
              href="/account/addresses"
              className="
              rounded-lg
              px-4
              py-3
              text-gray-800
              transition
              hover:bg-gray-100
              "
            >
              My Addresses
            </Link>



            <button
              onClick={() => {
                signOut();
                setOpen(false);
              }}
              className="
              rounded-lg
              px-4
              py-3
              text-left
              text-red-600
              transition
              hover:bg-red-50
              "
            >
              Logout
            </button>


          </div>


        </div>

      )}

    </div>
  );
}