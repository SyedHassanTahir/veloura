"use client";

import CompactDropdown from "@/app/components/shop/CompactDropdown";
import type { DropdownOption } from "@/app/components/shop/CompactDropdown";

const sortOptions: DropdownOption[] = [
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price Low → High" },
  { value: "price-high", label: "Price High → Low" },
  { value: "best", label: "Best Seller" },
];

interface SortBarProps {
  sortBy: string;
  onSortChange: (value: string) => void;
  productCount: number;
}

export default function SortBar({
  sortBy,
  onSortChange,
  productCount,
}: SortBarProps) {
  return (
    <section className="mx-auto max-w-7xl px-3">
      <div
        className="
          flex
          items-center
          justify-between
          border-y
          py-2.5
          gap-2
        "
      >

        {/* Product Count */}
        <p
          className="
            text-xs
            sm:text-sm
            text-gray-600
            whitespace-nowrap
          "
        >
          <span className="font-semibold text-gray-900">
            {productCount}
          </span>{" "}
          Products
        </p>


        {/* Sort */}
        <CompactDropdown
          ariaLabel="Sort products"
          value={sortBy}
          options={sortOptions}
          onChange={onSortChange}
          className="max-w-[150px]"
          compact
        />

      </div>
    </section>
  );
}