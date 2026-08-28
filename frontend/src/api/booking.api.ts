import { apiRequest } from "./client";

export interface CreateBookingData {
  eventId: string;

  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;

  items: {
    ticketTierId: string;
    quantity: number;
  }[];
}

export interface BookingResponse {
  id: string;
  eventId: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  totalAmount: number | string;
  items: {
    ticketTierId: string;
    quantity: number;
    unitPrice: number | string;
    totalPrice: number | string;
    ticketTier?: { name: string };
  }[];
}


export async function createBooking(
  data: CreateBookingData
): Promise<{ message: string; data: BookingResponse }> {
  return apiRequest<{ message: string; data: BookingResponse }>(
    "/bookings",
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
}


export async function getMyBookings(): Promise<{ data: unknown[] }> {
  return apiRequest<{ data: unknown[] }>("/bookings/my");
}

export async function toggleCheckIn(bookingId: string) {
  return apiRequest<{ data: { checkedIn: boolean } }>(
    `/bookings/${bookingId}/check-in`,
    { method: "PATCH" }
  );
}

export async function getPaidReceipt(bookingId: string, email?: string) {
  const query = email ? `?email=${encodeURIComponent(email)}` : "";
  return apiRequest<{ data: unknown }>(`/bookings/${bookingId}/receipt${query}`);
}

export async function confirmBooking(bookingId: string) {
  return apiRequest<{ data: unknown }>(
    `/bookings/${bookingId}/confirm`,
    { method: "PATCH" }
  );
}

export async function recoverPaidPasses(email: string, phone: string) {
  return apiRequest<{ data: unknown[] }>("/bookings/recover", {
    method: "POST",
    body: JSON.stringify({ email, phone }),
  });
}

export async function deleteBooking(bookingId: string) {
  return apiRequest<{ message: string }>(`/bookings/${bookingId}`, {
    method: "DELETE",
  });
}