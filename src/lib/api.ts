// ==================================================
// 1. BOOKING PAYLOAD TYPE (matches Zod schema)
// ==================================================
export interface CreateBookingPayload {
  branchId: "algiers" | "oran";
  pillarId: "hammam" | "massage" | "headspa" | "piscine" | "yoga";
  optionId: string;
  optionLabel: string;
  priceDzd: number;
  date: string; // "YYYY-MM-DD"
  timeSlot: string;
  fullName: string;
  phone: string;
  notes?: string;
  locale?: "fr" | "en";
}

// ==================================================
// 2. SEND BOOKING REQUEST TO EXPRESS BACKEND
//    Calls POST /api/bookings
// ==================================================
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function createBookingRequest(payload: CreateBookingPayload) {
  const response = await fetch(`${API_URL}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    // Throw a readable error message (from Zod or server)
    throw new Error(data.message || "Failed to save booking request");
  }

  return data; // { message, data: savedBooking }
}
