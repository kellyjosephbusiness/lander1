import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Shared Ethos CTA pill ("Check my price" / "Learn more").
// Exact metrics from ethos.com: Hauss 16px/500, #272727 on #59f8b1,
// padding 16px 20px, 8px radius, 1px border, subtle shadow.
const ctaBase =
  "inline-flex items-center justify-center rounded-[8px] border border-bright-clover bg-bright-clover px-5 py-4 font-sans text-base font-medium leading-5 text-night-100 shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-[filter] duration-200 hover:brightness-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cypress/40";

export function CtaButton({ className, ...props }: ComponentProps<"button">) {
  return <button className={cn(ctaBase, className)} {...props} />;
}

export function CtaLink({ className, ...props }: ComponentProps<"a">) {
  return <a className={cn(ctaBase, className)} {...props} />;
}
