import * as React from "react";

import { cn } from "./utils";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-white text-[#1E293B] flex flex-col gap-6 rounded-2xl border border-black/5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_0_40px_rgba(124,58,237,0.15)] hover:-translate-y-1 transition-all duration-300",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <h4
      data-slot="card-title"
      className={cn("leading-none font-['Plus_Jakarta_Sans',sans-serif] font-bold text-xl text-[#1E293B] tracking-tight", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-[#64748B] font-['Inter',sans-serif]", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 [&:last-child]:pb-6 font-['Inter',sans-serif]", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 pb-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

// Glass Card - Glassmorphism Effect
function GlassCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg transition-all duration-300 hover:bg-white/80 hover:shadow-xl",
        className,
      )}
      {...props}
    />
  );
}

// Gradient Card - For CTAs
function GradientCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] text-white rounded-2xl p-6 shadow-lg relative overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgba(124,58,237,0.3)]",
        className,
      )}
      {...props}
    />
  );
}

// Dark Card
function DarkCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-[#0F172A] text-white rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:border-[#7C3AED]/50 hover:shadow-[0_0_40px_rgba(124,58,237,0.2)]",
        className,
      )}
      {...props}
    />
  );
}

// Feature Card with Icon
function FeatureCard({
  className,
  icon,
  title,
  description,
  ...props
}: React.ComponentProps<"div"> & {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
}) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl p-8 border border-black/5 shadow-md transition-all duration-300 hover:shadow-[0_20px_40px_rgba(124,58,237,0.15)] hover:-translate-y-1 group",
        className,
      )}
      {...props}
    >
      {icon && (
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7C3AED]/10 to-[#06B6D4]/10 flex items-center justify-center mb-6 text-[#7C3AED] group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-xl text-[#1E293B] mb-3 tracking-tight">{title}</h3>
      )}
      {description && (
        <p className="text-[#64748B] leading-relaxed">{description}</p>
      )}
    </div>
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  GlassCard,
  GradientCard,
  DarkCard,
  FeatureCard,
};
