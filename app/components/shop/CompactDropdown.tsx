"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";

export interface DropdownOption {
  label: string;
  value: string;
}

interface CompactDropdownProps {
  ariaLabel: string;
  className?: string;
  compact?: boolean;
  labelledBy?: string;
  onChange: (value: string) => void;
  options: readonly DropdownOption[];
  value: string;
}

export default function CompactDropdown({
  ariaLabel,
  className = "",
  compact = false,
  labelledBy,
  onChange,
  options,
  value,
}: CompactDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeOptionIndex, setActiveOptionIndex] = useState(0);
  const dropdownId = useId();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const listboxId = `${dropdownId}-listbox`;
  const selectedOptionIndex = Math.max(
    options.findIndex((option) => option.value === value),
    0
  );
  const selectedOption = options[selectedOptionIndex];

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    listboxRef.current
      ?.querySelector<HTMLElement>(
        `[data-option-index="${activeOptionIndex}"]`
      )
      ?.scrollIntoView({ block: "nearest" });
  }, [activeOptionIndex, isOpen]);

  function chooseOption(index: number) {
    const option = options[index];
    if (!option) return;

    setIsOpen(false);
    onChange(option.value);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Tab" && isOpen) {
      setIsOpen(false);
      return;
    }

    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setActiveOptionIndex(selectedOptionIndex);
        setIsOpen(true);
        return;
      }

      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveOptionIndex((index) =>
        Math.max(0, Math.min(options.length - 1, index + direction))
      );
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveOptionIndex(event.key === "Home" ? 0 : options.length - 1);
      setIsOpen(true);
      return;
    }

    if (isOpen && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      chooseOption(activeOptionIndex);
    }
  }

  return (
    <div ref={dropdownRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        role="combobox"
        aria-label={labelledBy ? undefined : ariaLabel}
        aria-labelledby={labelledBy}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={
          isOpen ? `${listboxId}-option-${activeOptionIndex}` : undefined
        }
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            setActiveOptionIndex(selectedOptionIndex);
            setIsOpen(true);
          }
        }}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between border border-[#ded5c4] bg-white text-left text-[#292722] outline-none transition focus-visible:border-[#b89439] focus-visible:ring-2 focus-visible:ring-[#C8A45D] ${
          compact
            ? "min-h-10 rounded-md px-3 py-1.5 text-xs"
            : "min-h-11 rounded-xl px-4 py-2 text-sm"
        }`}
      >
        <span>{selectedOption?.label ?? value}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className={`ml-3 h-4 w-4 shrink-0 text-[#625d53] transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path
            d="m5 7.5 5 5 5-5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      </button>
      {isOpen && (
        <div
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-label={labelledBy ? undefined : ariaLabel}
          aria-labelledby={labelledBy}
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-52 overflow-y-auto overscroll-contain rounded-xl border border-[#ded5c4] bg-white p-1 shadow-xl"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeOptionIndex;

            return (
              <div
                key={`${option.value}-${index}`}
                id={`${listboxId}-option-${index}`}
                data-option-index={index}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveOptionIndex(index)}
                onClick={() => chooseOption(index)}
                className={`cursor-pointer rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-[#FAF7F2] text-[#171714]"
                    : "text-[#4c473d] hover:bg-[#FAF7F2]"
                } ${isSelected ? "font-semibold" : ""}`}
              >
                {option.label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
