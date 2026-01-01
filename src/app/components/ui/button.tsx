import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 focus-visible:ring-offset-2 font-['Plus_Jakarta_Sans',sans-serif]",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white shadow-md hover:shadow-[0_10px_40px_rgba(124,58,237,0.3)] hover:-translate-y-0.5 rounded-full",
        secondary:
          "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-md hover:shadow-[0_10px_40px_rgba(79,70,229,0.3)] hover:-translate-y-0.5 rounded-full",
        accent:
          "bg-gradient-to-r from-[#F59E0B] to-[#EC4899] text-white shadow-md hover:shadow-[0_10px_40px_rgba(245,158,11,0.3)] hover:-translate-y-0.5 rounded-full",
        outline:
          "border-2 border-[#7C3AED] bg-transparent text-[#7C3AED] hover:bg-[#7C3AED]/5 rounded-full",
        ghost:
          "text-[#7C3AED] hover:bg-[#7C3AED]/10 rounded-full",
        glass:
          "bg-white/70 backdrop-blur-xl border border-white/20 text-[#1E293B] hover:bg-white/90 shadow-lg rounded-full",
        dark:
          "bg-[#0F172A] text-white hover:bg-[#1E293B] shadow-lg hover:shadow-[0_10px_40px_rgba(15,23,42,0.4)] rounded-full",
        link:
          "text-[#7C3AED] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-full gap-1.5 px-4 text-xs",
        lg: "h-12 rounded-full px-8 text-base",
        xl: "h-14 rounded-full px-10 text-lg",
        icon: "size-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean;
    }
>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
