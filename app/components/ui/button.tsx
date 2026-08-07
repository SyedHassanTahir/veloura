import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "danger";

type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-300",
        "active:scale-95",
        "disabled:opacity-50 disabled:cursor-not-allowed",

        variant === "primary" &&
          "bg-slate-900 text-white hover:bg-slate-800 shadow-lg hover:shadow-xl",

        variant === "secondary" &&
          "bg-slate-100 hover:bg-slate-200",

        variant === "outline" &&
          "border border-slate-300 bg-white hover:bg-slate-100",

        variant === "danger" &&
          "bg-red-600 text-white hover:bg-red-700",

        size === "sm" && "h-10 px-4",

        size === "md" && "h-12 px-6",

        size === "lg" && "h-14 px-8 text-lg",

        className
      )}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}