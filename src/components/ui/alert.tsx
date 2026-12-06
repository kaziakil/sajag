import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const alertVariants = cva(
  "flex items-start gap-3 rounded-lg border p-3.5 text-sm leading-relaxed",
  {
    variants: {
      variant: {
        info: "border-[#93C5FD] bg-[#EFF6FF] text-[#1E3A8A]",
        warning: "border-[#FCD34D] bg-[#FFFBEB] text-[#92400E]",
        danger: "border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]",
        success: "border-[#86EFAC] bg-[#F0FDF4] text-[#166534]",
        neutral: "border-border bg-surface-muted text-text-secondary",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export interface AlertProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}
