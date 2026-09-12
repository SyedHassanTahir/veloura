"use client";

import { useEffect, useState } from "react";

type Address = {
    id?: string;
    fullName: string;
    phone: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
    type: "HOME" | "OFFICE" | "OTHER";
    isDefault: boolean;
};

interface AddressFormProps {
    address?: Address;
    closeModal?: () => void;
    onSuccess?: () => void;
}

export default function AddressForm({
    address,
    closeModal,
    onSuccess,
}: AddressFormProps) {
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState<Address>({
        fullName: "",
        phone: "",
        address: "",
        city: "",
        province: "",
        postalCode: "",
        type: "HOME",
        isDefault: false,
    });

    // Fill form when editing
    useEffect(() => {
        if (address) {
            setForm(address);
        }
    }, [address]);

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await fetch(
                address ? `/api/address/${address.id}` : "/api/address",
                {
                    method: address ? "PATCH" : "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(form),
                }
            );

            if (!response.ok) {
                throw new Error("Failed");
            }

            onSuccess?.();

            closeModal?.();
        } catch (error) {
            console.error(error);
            alert("Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-2xl font-semibold">
                {address ? "Edit Address" : "Add New Address"}
            </h2>

            <input
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                className="input"
                required
            />

            <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="input"
                required
            />

            <textarea
                name="address"
                placeholder="Street Address"
                value={form.address}
                onChange={handleChange}
                className="input"
                required
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <input
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    className="input"
                    required
                />

                <input
                    name="postalCode"
                    placeholder="Postal Code"
                    value={form.postalCode}
                    onChange={handleChange}
                    className="input"
                />
            </div>

            <select
                name="province"
                value={form.province}
                onChange={handleChange}
                className="input"
                required
            >
                <option value="">Select Province</option>
                <option value="Punjab">Punjab</option>
                <option value="Sindh">Sindh</option>
                <option value="KPK">KPK</option>
                <option value="Balochistan">Balochistan</option>
            </select>

            <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="input"
            >
                <option value="HOME">Home</option>
                <option value="OFFICE">Office</option>
                <option value="OTHER">Other</option>
            </select>

            <label className="flex items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    checked={form.isDefault}
                    onChange={(e) =>
                        setForm((prev) => ({
                            ...prev,
                            isDefault: e.target.checked,
                        }))
                    }
                />

                Set as default
            </label>

            <button
                disabled={loading}
                className="w-full rounded-xl bg-black py-3 font-medium text-white transition hover:bg-gray-800 disabled:opacity-60"
            >
                {loading
                    ? address
                        ? "Updating..."
                        : "Saving..."
                    : address
                        ? "Update Address"
                        : "Save Address"}
            </button>
        </form>
    );
}