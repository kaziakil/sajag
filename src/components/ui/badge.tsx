import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-tight",
  {
    variants: {
      variant: {
        default: "border-border bg-surface-muted text-foreground",
        primary: "border-primary bg-primary text-primary-foreground",
        secondary: "border-secondary bg-secondary text-secondary-foreground",
        scam: "border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]",
        suspicious: "border-[#D97706] bg-[#FFFBEB] text-[#92400E]",
        clear: "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]",
        unknown: "border-[#64748B] border-dashed bg-[#F1F5F9] text-[#334155]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
