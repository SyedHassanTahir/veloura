import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-white border border-slate-200 shadow-xl p-8",
        className
      )}
    >
      {children}
    </div>
  );
}