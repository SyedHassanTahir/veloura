"use client";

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
        <div className="relative">

          <select
            value={sortBy}
            onChange={(e) =>
              onSortChange(e.target.value)
            }
            className="
              appearance-none
              rounded-md
              border
              border-gray-300
              bg-white
              px-3
              py-1.5
              pr-7
              text-xs
              sm:text-sm
              text-gray-700
              outline-none
              focus:border-[#C8A45D]
              cursor-pointer
              max-w-[150px]
            "
          >

            <option value="newest">
              Newest
            </option>

            <option value="price-low">
              Price Low → High
            </option>

            <option value="price-high">
              Price High → Low
            </option>

            <option value="best">
              Best Seller
            </option>

          </select>

          {/* Arrow */}
          <span
            className="
              pointer-events-none
              absolute
              right-2
              top-1/2
              -translate-y-1/2
              text-gray-500
              text-xs
            "
          >
            ▼
          </span>

        </div>

      </div>
    </section>
  );
}