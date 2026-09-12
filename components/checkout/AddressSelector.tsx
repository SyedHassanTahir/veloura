"use client";

import { useEffect, useState } from "react";

type Address = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
 province: string;
  postalCode?: string;
};

interface Props {
  onSelect: (address: Address) => void;
}

export default function AddressSelector({
  onSelect,
}: Props) {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/address");

        if (!res.ok) {
          setAddresses([]);
          return;
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          setAddresses(data);
        } else {
          setAddresses([]);
        }
      } catch {
        setAddresses([]);
      }
    }

    load();
  }, []);

  if (addresses.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border p-6">
      <h2 className="text-2xl font-bold">
        Delivery Address
      </h2>

      <div className="mt-5 space-y-4">
        {addresses.map((item) => (
          <label
            key={item.id}
            className={`block cursor-pointer rounded-2xl border p-5 transition ${
              selected === item.id
                ? "border-black bg-gray-50"
                : "border-gray-200"
            }`}
          >
            <div className="flex gap-3">
              <input
                type="radio"
                name="address"
                checked={selected === item.id}
                onChange={() => {
                  setSelected(item.id);
                  onSelect(item);
                }}
              />

              <div>
                <p className="font-semibold">
                  {item.fullName}
                </p>

                <p className="text-sm text-gray-500">
                  {item.phone}
                </p>

                <p className="mt-2 text-sm">
                  {item.address}
                </p>

                <p className="text-sm">
                  {item.city}, {item.province}
                </p>
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}