import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "dark" | "light" | "outlineLight" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-navy-950 shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)] hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-[0_12px_24px_-10px_rgb(16_185_129/0.7)] active:translate-y-0",
  secondary: "bg-white text-navy-900 ring-1 ring-navy-900/15 hover:ring-navy-900/30 hover:bg-paper",
  dark: "bg-navy-900 text-white hover:-translate-y-0.5 hover:bg-navy-800 active:translate-y-0",
  light: "bg-white text-navy-950 hover:bg-brand-50",
  outlineLight: "text-white ring-1 ring-white/25 hover:-translate-y-0.5 hover:bg-white/10 hover:ring-white/45",
  ghost: "text-navy-800 hover:text-navy-950 hover:bg-navy-900/5",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-7 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,box-shadow,transform,color] duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none";

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant, size, className, children, ...rest }: ButtonLinkProps) {
  const cls = buttonClasses(variant, size, className);
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
