import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { getPaidReceipt } from '../../api/booking.api';

interface PendingPass {
  bookingId: string;
  eventTitle: string;
  tierName: string;
  quantity: number;
  attendeeName: string;
  attendeeEmail: string;
  totalAmount: number;
  eventDate: string;
  venueName: string;
  location: string;
}

const toPass = (value: any): PendingPass => ({
  bookingId: String(value?.id ?? ''),
  eventTitle: String(value?.event?.title ?? 'Event'),
  tierName: String(value?.items?.[0]?.ticketTier?.name ?? 'Ticket'),
  quantity: Number(value?.items?.[0]?.quantity ?? 0),
  attendeeName: String(value?.attendeeName ?? ''),
  attendeeEmail: String(value?.attendeeEmail ?? ''),
  totalAmount: Number(value?.totalAmount ?? 0),
  eventDate: value?.event?.startDate
    ? `${new Date(value.event.startDate).toLocaleDateString()} - ${new Date(value.event.endDate).toLocaleDateString()}`
    : '',
  venueName: String(value?.event?.venueName ?? ''),
  location: String(value?.event?.location ?? ''),
});

interface PaymentResultViewProps {
  successful: boolean;
  bookingId: string | null;
  onReturnHome: () => void;
}

export const PaymentResultView: React.FC<PaymentResultViewProps> = ({
  successful,
  bookingId,
  onReturnHome,
}) => {
  const [pass, setPass] = useState<PendingPass | null>(null);
  const [loading, setLoading] = useState(successful);

  useEffect(() => {
    if (!successful || !bookingId) {
      setLoading(false);
      return;
    }

    void getPaidReceipt(bookingId)
      .then((response) => {
        const confirmedPass = toPass(response.data);
        setPass(confirmedPass);
        const storedPasses = JSON.parse(localStorage.getItem('eventpulse_passes_v1') || '[]') as PendingPass[];
        const updatedPasses = [
          confirmedPass,
          ...storedPasses.filter((item) => item.bookingId !== confirmedPass.bookingId),
        ];
        localStorage.setItem('eventpulse_passes_v1', JSON.stringify(updatedPasses));
      })
      .finally(() => setLoading(false));
  }, [successful, bookingId]);

  return (
    <main className="min-h-screen bg-[#FAFAFC] px-4 py-16 text-[#131b2e]">
      <section className="mx-auto max-w-xl rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-sm">
        {successful ? (
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
        ) : (
          <XCircle className="mx-auto h-14 w-14 text-rose-600" />
        )}
        <h1 className="mt-4 text-2xl font-bold">
          {successful ? 'Payment confirmed' : 'Payment failed'}
        </h1>
        {successful && loading ? (
          <p className="mt-3 text-sm text-slate-600">Loading your confirmed pass...</p>
        ) : successful && pass ? (
          <div className="mt-6 space-y-3 rounded-xl border border-dashed border-[#6366F1]/50 bg-[#F8FAFC] p-5 text-left text-sm">
            <h2 className="text-lg font-bold">{pass.eventTitle}</h2>
            <p><strong>Pass:</strong> {pass.tierName} x{pass.quantity}</p>
            <p><strong>Attendee:</strong> {pass.attendeeName}</p>
            <p><strong>Email:</strong> {pass.attendeeEmail}</p>
            <p><strong>Date:</strong> {pass.eventDate}</p>
            <p><strong>Venue:</strong> {pass.venueName}, {pass.location}</p>
            <p><strong>Amount:</strong> {pass.totalAmount.toFixed(2)}</p>
            <p className="pt-2 text-xs text-slate-500">Booking reference: {pass.bookingId}</p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-600">
            Your payment was not completed. No pass was issued.
          </p>
        )}
        <button
          type="button"
          onClick={onReturnHome}
          className="mt-6 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4f52c1]"
        >
          Return to events
        </button>
      </section>
    </main>
  );
};
