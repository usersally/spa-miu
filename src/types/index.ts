export type BranchId = "algiers" | "oran";

export interface Branch {
  id: BranchId;
  city: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  mapUrl: string;
}

export interface Ritual {
  description?: string;
  id: string;
  title: string;
  category: "massage" | "hammam" | "skincare" | "wellness";
  shortDescription: string;
  durationMinutes: number;
  priceDzd: number;
  depositDzd: number;
  featured: boolean;
  availableBranches: BranchId[];
}

export interface BookingDraft {
  branchId: BranchId;
  ritualId: string | null;
  date: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
}
