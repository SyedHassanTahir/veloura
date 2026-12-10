"use client";

interface QuantitySelectorProps {
  quantity: number;
  max: number;
  onChange: (quantity: number) => void;
}

export default function QuantitySelector({
  quantity,
  max,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="flex w-fit items-center rounded-full border border-[#ded5c4]">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="px-4 py-3 text-xl transition hover:text-[#9b7c2d] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
      >
        −
      </button>
      <span aria-live="polite" className="min-w-10 px-4 text-center font-medium">
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => onChange(Math.min(max, quantity + 1))}
        className="px-4 py-3 text-xl transition hover:text-[#9b7c2d] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
      >
        +
      </button>
    </div>
  );
}