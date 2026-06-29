import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

/**
 * WAV Button System — built with CVA per tech-stack.md conventions.
 * Uses WAV brand tokens from globals.css.
 * Zero border radius enforced (brand policy).
 */
const buttonVariants = cva(
  // Base — shared by all variants
  "inline-flex items-center gap-2 font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6ff00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181b25] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#a6ff00] text-black border-0 hover:bg-[#8fd900]",
        secondary:
          "bg-transparent text-[#f0f2f7] border border-[#2a2e3b] hover:border-[#a6ff00] hover:text-[#a6ff00] hover:bg-[rgba(166,255,0,0.05)]",
        ghost:
          "bg-transparent text-[#8a93a8] border-0 hover:text-[#f0f2f7]",
        danger:
          "bg-[#fb3748] text-white border-0 hover:bg-[#e02d3d]",
        outline:
          "bg-transparent text-[#a6ff00] border border-[#a6ff00] hover:bg-[rgba(166,255,0,0.08)]",
      },
      size: {
        sm: "px-3 py-2 text-xs",
        md: "px-4 py-2.5 text-sm",
        lg: "px-6 py-3 text-sm",
        xl: "px-7 py-3.5 text-base",
      },
      radius: {
        none: "rounded-none",   // WAV default — zero-radius policy
        sm: "rounded-sm",        // only for special exceptions
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      radius: "none",
    },
  }
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type ButtonAsLink = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({ className, variant, size, radius, children, href, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, radius }), className);

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("//");
    return (
      <Link
        href={href}
        className={classes}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

export { buttonVariants };
