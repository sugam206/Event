import { apiRequest } from "./client";

export interface EsewaPayment {
  amount: string;
  tax_amount: string;
  total_amount: string;
  transaction_uuid: string;
  product_code: string;
  product_service_charge: string;
  product_delivery_charge: string;
  success_url: string;
  failure_url: string;
  signed_field_names: string;
  signature: string;
  payment_url: string;
}

export async function initiatePayment(
  bookingId: string
): Promise<{ message: string; data: EsewaPayment }> {
  return apiRequest<{ message: string; data: EsewaPayment }>(
    "/payments/initiate",
    {
      method: "POST",

      body: JSON.stringify({
        bookingId,
      }),
    }
  );
}