"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";

export default function AdminRedirect() {
  const { data: session, status } = useSession();

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "loading") return;

    if (
      session?.user?.role === "ADMIN" &&
      !pathname.startsWith("/admin")
    ) {
      router.replace("/admin");
    }
  }, [session, status, pathname, router]);

  return null;
}