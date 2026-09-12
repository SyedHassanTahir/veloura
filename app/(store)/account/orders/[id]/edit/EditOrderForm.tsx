"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";

type Props = {
  order: {
    id: string;
    customerName: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
};

export default function EditOrderForm({
  order,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    customerName: order.customerName,
    phone: order.phone,
    address: order.address,
    city: order.city,
    postalCode: order.postalCode,
  });

  const [message, setMessage] = useState("");

  async function saveChanges() {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        `/api/orders/${order.id}/edit`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (res.ok) {
        router.push(`/account/orders/${order.id}`);
        router.refresh();
      } else {
        setMessage(data.error || "Something went wrong");
      }
    } catch {
      setMessage("Failed to update order");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 rounded-3xl bg-white p-8 shadow-sm">

      <div className="space-y-5">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Full Name
          </label>

          <input
            value={form.customerName}
            onChange={(e) =>
              setForm({
                ...form,
                customerName: e.target.value,
              })
            }
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C8A45D]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Phone
          </label>

          <input
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C8A45D]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Address
          </label>

          <textarea
            rows={3}
            value={form.address}
            onChange={(e) =>
              setForm({
                ...form,
                address: e.target.value,
              })
            }
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C8A45D]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            City
          </label>

          <input
            value={form.city}
            onChange={(e) =>
              setForm({
                ...form,
                city: e.target.value,
              })
            }
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C8A45D]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Postal Code
          </label>

          <input
            value={form.postalCode}
            onChange={(e) =>
              setForm({
                ...form,
                postalCode: e.target.value,
              })
            }
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C8A45D]"
          />
        </div>

      </div>

      <button
        onClick={saveChanges}
        disabled={loading}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 font-semibold text-white transition hover:bg-[#C8A45D] disabled:opacity-50"
      >
        <Save size={18} />

        {loading ? "Saving..." : "Save Changes"}
      </button>

      {message && (
        <p className="mt-4 text-center text-sm text-red-600">
          {message}
        </p>
      )}

    </div>
  );
}