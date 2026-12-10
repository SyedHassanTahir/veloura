"use client";

import { signOut } from "next-auth/react";
import { Bell, LogOut, UserCircle2 } from "lucide-react";

interface TopbarProps {
  name: string;
  email: string;
}

export default function Topbar({
  name,
  email,
}: TopbarProps) {
  return (
    <header
      className="
      sticky
      top-0
      z-40
      flex
      h-20
      items-center
      justify-between
      border-b
      bg-white
      px-8
      shadow-sm
      "
    >
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Welcome back, {name}
        </p>
      </div>

      <div className="flex items-center gap-6">

        <button className="relative">
          <Bell className="h-6 w-6 text-gray-600" />
        </button>

        <div className="flex items-center gap-3">

          <UserCircle2 className="h-10 w-10 text-[#C8A45D]" />

          <div>
            <p className="font-semibold">
              {name}
            </p>

            <p className="text-sm text-gray-500">
              {email}
            </p>
          </div>

        </div>

        <button
          onClick={() =>
            signOut({
              callbackUrl: "/login",
            })
          }
          className="
          flex
          items-center
          gap-2
          rounded-lg
          border
          px-4
          py-2
          transition
        hover:bg-red-500
        hover:text-white  "
        >
          <LogOut size={18} />

          Logout
        </button>

      </div>
    </header>
  );
}