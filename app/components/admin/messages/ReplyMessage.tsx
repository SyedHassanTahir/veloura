"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReplyMessage({
  id,
  currentReply,
}: {
  id: string;
  currentReply?: string | null;
}) {
  const router = useRouter();

  const [reply, setReply] = useState(currentReply || "");
  const [loading, setLoading] = useState(false);

  async function sendReply() {
    if (!reply.trim()) {
      alert("Please write a reply.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`/api/admin/messages/${id}/reply`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reply,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong.");
        return;
      }

      alert("Reply sent successfully.");

      router.refresh();

    } catch (error) {
      console.error(error);
      alert("Server error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">

      <textarea
        rows={8}
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        placeholder="Write your reply to the customer..."
        className="
        w-full
        rounded-xl
        border
        p-4
        outline-none
        focus:border-[#D4AF37]
        "
      />

      <button
        onClick={sendReply}
        disabled={loading}
        className="
        rounded-xl
        bg-[#D4AF37]
        px-6
        py-3
        font-semibold
        text-black
        hover:opacity-90
        disabled:opacity-60
        "
      >
        {loading ? "Sending..." : "Send Reply"}
      </button>

    </div>
  );
}