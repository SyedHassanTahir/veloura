"use client";

import { useEffect, useState } from "react";
import AddressForm from "./AddressForm";

interface AddressModalProps {
    address?: any;
    onClose?: () => void;
    onSuccess?: () => void;
}

export default function AddressModal({
    address,
    onClose,
    onSuccess,
}: AddressModalProps) {
    const [open, setOpen] = useState(false);

    // Open automatically when editing
    useEffect(() => {
        if (address) {
            setOpen(true);
        }
    }, [address]);

    function close() {
        setOpen(false);
        onClose?.();
    }

    return (
        <>
            {!address && (
                <button
                    onClick={() => setOpen(true)}
                    className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                    + Add New Address
                </button>
            )}

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="relative w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">
                        <button
                            onClick={close}
                            className="absolute right-6 top-6 text-2xl text-gray-500 hover:text-black"
                        >
                            ×
                        </button>

                        <AddressForm
                            address={address}
                            closeModal={close}
                            onSuccess={onSuccess}
                        />
                    </div>
                </div>
            )}
        </>
    );
}