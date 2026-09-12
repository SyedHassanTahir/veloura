"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div className="flex w-fit items-center rounded-full border">

      <button
        onClick={decrease}
        className="px-5 py-3 text-xl hover:text-[#C8A45D]"
      >
        −
      </button>

      <span className="px-8 font-medium">
        {quantity}
      </span>

      <button
        onClick={increase}
        className="px-5 py-3 text-xl hover:text-[#C8A45D]"
      >
        +
      </button>

    </div>
  );
}