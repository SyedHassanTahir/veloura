"use client";

import { useId } from "react";

import CompactDropdown from "@/app/components/shop/CompactDropdown";
import { giftOccasions, giftTypes } from "@/lib/gift-marketplace";

const occasionOptions = [
  { value: "", label: "All occasions" },
  ...giftOccasions.map((occasion) => ({
    value: occasion,
    label: occasion,
  })),
];



interface Props{

selectedGiftType:string;

selectedOccasion:string;

onGiftTypeChange:(giftType:string)=>void;

onOccasionChange:(occasion:string)=>void;

}




export default function CategoryTabs({

selectedGiftType,

selectedOccasion,

onGiftTypeChange,

onOccasionChange,

}:Props){

const occasionLabelId = useId();

return (

<div className="mx-auto mt-8 max-w-7xl space-y-5 px-5 sm:px-8">
  <div
    className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
    role="group"
    aria-label="Filter by gift type"
  >
    <button
      type="button"
      onClick={() => onGiftTypeChange("")}
      aria-pressed={!selectedGiftType}
      className={`min-h-11 w-full min-w-0 rounded-full px-2.5 py-2 text-center text-xs font-medium transition sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:px-4 sm:py-2.5 sm:text-sm ${
        !selectedGiftType
          ? "bg-[#C8A45D] text-[#171510]"
          : "border border-[#ded5c4] bg-white text-[#4c473d] hover:border-[#C8A45D]"
      }`}
    >
      All gifts
    </button>
    {giftTypes.map((giftType) => (
      <button
        key={giftType}
        type="button"
        onClick={() => onGiftTypeChange(giftType)}
        aria-pressed={selectedGiftType === giftType}
        className={`min-h-11 w-full min-w-0 rounded-full px-2.5 py-2 text-center text-xs font-medium transition sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:px-4 sm:py-2.5 sm:text-sm ${
          selectedGiftType === giftType
            ? "bg-[#C8A45D] text-[#171510]"
            : "border border-[#ded5c4] bg-white text-[#4c473d] hover:border-[#C8A45D]"
        }`}
      >
        {giftType}
      </button>
    ))}
  </div>

  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
    <span id={occasionLabelId} className="text-sm font-medium text-[#4c473d]">
      Shop by occasion
    </span>
    <CompactDropdown
      ariaLabel="Shop by occasion"
      labelledBy={occasionLabelId}
      value={selectedOccasion}
      options={occasionOptions}
      onChange={onOccasionChange}
      className="sm:w-64"
    />
  </div>
</div>


);


}