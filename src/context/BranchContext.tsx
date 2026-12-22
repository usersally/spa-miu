"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Branch, BranchId } from "@/src/types";
import { Branches } from "@/src/data/spaData";

interface BranchContextType {
  branchId: BranchId;
  branch: Branch;
  setBranchId: (id: BranchId) => void;
}

const BranchContext = createContext<BranchContextType | undefined>(undefined);

export function BranchProvider({ children }: { children: ReactNode }) {
  const [branchId, setBranchId] = useState<BranchId>("algiers");

  return (
    <BranchContext.Provider
      value={{
        branchId,
        branch: Branches[branchId],
        setBranchId,
      }}
    >
      {children}
    </BranchContext.Provider>
  );
}

export function useBranch() {
  const context = useContext(BranchContext);
  if (!context) {
    throw new Error("useBranch must be used inside a BranchProvider");
  }
  return context;
}
