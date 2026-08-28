import React, { useState } from 'react';
import { EventData, TicketTier, PurchasedTicket } from '../../types';
import { createBooking } from '../../api/booking.api';
import { initiatePayment } from '../../api/payment.api';
import { submitToEsewa } from '../../api/esewaSubmit.api';
import { 
  X, 
  ShieldCheck, 
  ArrowRight,
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: EventData;
  selectedTier: TicketTier;
  quantity: number;
  onPurchaseSuccess?: (ticket: PurchasedTicket) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  event,
  selectedTier,
  quantity,
}) => {
  const [step, setStep] = useState<'details' | 'payment'>('details');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form Fields
  const [fullName, setFullName] = useState('Alex Rivera');
  const [email, setEmail] = useState('alex.rivera@innovatetech.io');
  const [phone, setPhone] = useState('');

  // Payment Fields
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const rawSubtotal = selectedTier.price * quantity;
  const finalTotal = rawSubtotal;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;
    setStep('payment');
  };

  const handleFinalPayment = async () => {
    setIsProcessing(true);
    setErrorMsg(null);

    try {
      const bookingResponse = await createBooking({
        eventId: event.id,
        attendeeName: fullName.trim(),
        attendeeEmail: email.trim(),
        attendeePhone: phone.trim(),
        items: [{ ticketTierId: selectedTier.id, quantity }],
      });
      const paymentResponse = await initiatePayment(bookingResponse.data.id);
      sessionStorage.setItem('eventpulse_pending_pass', JSON.stringify({
        bookingId: bookingResponse.data.id,
        eventId: event.id,
        eventTitle: event.title,
        tierName: selectedTier.name,
        quantity,
        attendeeName: fullName.trim(),
        attendeeEmail: email.trim(),
        totalAmount: Number(bookingResponse.data.totalAmount),
        eventDate: `${event.startDate} - ${event.endDate}`,
        venueName: event.venueName,
        location: event.location,
      }));
      submitToEsewa(paymentResponse.data);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Payment could not be started.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-[#E2E8F0] shadow-[0px_24px_60px_rgba(15,23,42,0.25)] overflow-hidden relative my-8">
        {/* Header */}
        <div className="bg-[#faf8ff] border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold text-xl text-[#4648d4] tracking-tight">EventPulse</span>
            <span className="text-xs bg-[#eaedff] text-[#4648d4] font-semibold px-2 py-0.5 rounded-full">
              Checkout
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#E2E8F0]/60 hover:bg-[#E2E8F0] flex items-center justify-center text-[#464554] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {/* STEP 1: Attendee Info */}
          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              <div>
                <h3 className="font-bold text-lg text-[#131b2e]">Attendee Information</h3>
                <p className="text-xs text-[#767586]">
                  Your pass and digital conference credentials will be registered to this name.
                </p>
              </div>

              {/* Selected Order Summary Banner */}
              <div className="bg-[#f2f3ff] border border-[#e2e7ff] rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm text-[#131b2e]">{selectedTier.name}</h4>
                  <p className="text-xs text-[#767586]">
                    {quantity}x ticket{quantity > 1 ? 's' : ''} • {event.venueName}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-base text-[#4648d4]">${finalTotal}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#131b2e] mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#6366F1] bg-[#F8FAFC]"
                    placeholder="e.g. Alex Rivera"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#131b2e] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#6366F1] bg-[#F8FAFC]"
                    placeholder="alex@company.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#131b2e] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#6366F1] bg-[#F8FAFC]"
                    placeholder="e.g. +1 555 123 4567"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#464554] hover:bg-[#F8FAFC] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#6366F1] text-white font-semibold text-sm px-6 py-2.5 rounded-xl border-b-[3px] border-[#4f52c1] hover:scale-[1.01] active:scale-[0.99] transition-transform flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Payment */}
          {step === 'payment' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#131b2e]">Payment Details</h3>
                  <p className="text-xs text-[#767586]">Encrypted & secure checkout</p>
                </div>
                <button
                  onClick={() => setStep('details')}
                  className="text-xs font-semibold text-[#6366F1] hover:underline cursor-pointer"
                >
                  Edit details
                </button>
              </div>

              <div className="bg-[#f2f3ff] p-5 rounded-xl border border-[#e2e7ff] text-center space-y-2">
                <p className="text-sm font-semibold text-[#131b2e]">Pay securely with eSewa</p>
                <p className="text-xs text-[#767586]">You will be redirected to eSewa to complete payment.</p>
              </div>

              {/* Total Summary */}
              {errorMsg && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {errorMsg}
                </p>
              )}
              <div className="border-t border-[#E2E8F0] pt-3 flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#767586]">Total Due Today</span>
                  <p className="font-extrabold text-2xl text-[#131b2e]">${finalTotal}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#065F46] font-semibold bg-[#D1FAE5] px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Guaranteed
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="button"
                onClick={handleFinalPayment}
                disabled={isProcessing}
                className="w-full bg-[#6366F1] text-white font-semibold text-base py-3.5 rounded-xl border-b-[3px] border-[#4f52c1] hover:scale-[1.01] active:scale-[0.99] transition-transform active:border-b-0 active:translate-y-0.75 shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    Authorizing Payment...
                  </span>
                ) : (
                  <span>Authorize & Pay ${finalTotal}</span>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
