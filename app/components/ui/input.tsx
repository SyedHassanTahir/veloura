import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-sm font-semibold text-slate-700">
            {label}
          </label>
        )}

        <input
          ref={ref}
          className={cn(
            "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3",
            "transition-all duration-300",
            "focus:border-slate-900 focus:ring-4 focus:ring-slate-200 outline-none",
            error && "border-red-500 focus:ring-red-200",
            className
          )}
          {...props}
        />

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;