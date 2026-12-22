import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/60 bg-white/65 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white/80 hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
}
