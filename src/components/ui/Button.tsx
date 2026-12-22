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
      "border border-[#F7E7C4]/80 bg-gradient-to-r from-[#D9B077] via-[#F5E0B7] via-50% to-[#E4A9A3] text-[#3A2E2B] shadow-[0_6px_20px_rgba(217,176,119,0.4),inset_0_1px_0_rgba(255,255,255,0.85)] hover:brightness-105 hover:shadow-[0_8px_26px_rgba(228,169,163,0.55),inset_0_1px_0_rgba(255,255,255,0.95)]",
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
