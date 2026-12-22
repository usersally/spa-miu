import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer disabled:opacity-50";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#E6C7B2] via-[#EED6C4] to-[#D9B89C] text-[#3A2E2B] shadow-sm hover:shadow-md hover:brightness-105",
    outline:
      "border border-[#D9B89C]/70 bg-white/40 text-[#3A2E2B] backdrop-blur-sm hover:bg-white/70",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
