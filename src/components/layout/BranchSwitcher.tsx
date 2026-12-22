"use client";

import { useBranch } from "@/src/context/BranchContext";
import { BranchId } from "@/src/types";

export function BranchSwitcher() {
  const { branchId, setBranchId } = useBranch();

  const branches: { id: BranchId; label: string }[] = [
    { id: "algiers", label: "Algiers" },
    { id: "oran", label: "Oran" },
  ];

  return (
    <div className="inline-flex items-center rounded-full border border-white/40 bg-white/25 p-1 backdrop-blur-md">
      {branches.map((item) => {
        const isActive = branchId === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setBranchId(item.id)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
              isActive
                ? "bg-white text-[#3A2E2B] shadow-sm"
                : "text-white/90 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
