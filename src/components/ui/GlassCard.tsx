import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/75 bg-gradient-to-b from-white/55 via-white/35 to-[#F3E5E1]/35 p-5 shadow-[0_12px_32px_rgba(58,46,43,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 hover:bg-white/60 hover:shadow-[0_16px_40px_rgba(58,46,43,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] ${className}`}
    >
      {children}
    </div>
  );
}
