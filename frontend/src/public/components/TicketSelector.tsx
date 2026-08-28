import React, { useState } from 'react';
import { EventData, TicketTier } from '../../types';
import { Check, Plus, Minus, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

interface TicketSelectorProps {
  event: EventData;
  onInitiateCheckout: (tier: TicketTier, quantity: number) => void;
}

export const TicketSelector: React.FC<TicketSelectorProps> = ({
  event,
  onInitiateCheckout
}) => {
  const tiers = event?.ticketTiers && event.ticketTiers.length > 0
    ? event.ticketTiers
    : [
        {
          id: 'general-admission',
          name: 'General Admission',
          price: 99,
          perks: ['Main Stage Access', 'Event Badge'],
          remainingSeats: 100,
          totalCapacity: 100,
        }
      ];

  const [selectedTierId, setSelectedTierId] = useState<string>(
    tiers[0]?.id || 'general-admission'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const selectedTier = tiers.find((t) => t.id === selectedTierId) || tiers[0];

  const rawSubtotal = selectedTier ? selectedTier.price * quantity : 0;

  return (
    <div id="ticket-selector-card" className="sticky  top-24 bg-white border border-[#E2E8F0] rounded-2xl shadow-[0px_12px_32px_rgba(15,23,42,0.12)] p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-2xl text-[#131b2e] tracking-tight">
          Select Tickets
        </h2>
        <span className="text-xs bg-[#D1FAE5] text-[#065F46] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Live Sales
        </span>
      </div>


      <div className="flex flex-col gap-4">
        {tiers.map((tier) => {
          const isChecked = selectedTierId === tier.id;
          return (
            <label
              key={tier.id}
              onClick={() => setSelectedTierId(tier.id)}
              className="cursor-pointer group block"
            >
              <input
                type="radio"
                name="ticket_tier"
                value={tier.id}
                checked={isChecked}
                onChange={() => setSelectedTierId(tier.id)}
                className="peer sr-only"
              />
              <div
                className={`p-4 rounded-xl border transition-all relative overflow-hidden ${
                  isChecked
                    ? 'border-[#6366F1] bg-[#f2f3ff] shadow-xs'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#6366F1]/50'
                }`}
              >
               
                <div
                  className={`absolute right-4 top-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isChecked
                      ? 'border-[#6366F1] bg-[#6366F1]'
                      : 'border-[#767586] bg-transparent group-hover:border-[#6366F1]'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 text-white transition-opacity ${
                      isChecked ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>

    
                {tier.badge && (
                  <div className="absolute top-0 right-12 bg-[#D1FAE5] text-[#065F46] text-[10px] px-2 py-0.5 rounded-b-md font-bold uppercase tracking-wider shadow-xs">
                    {tier.badge}
                  </div>
                )}

                <div className="pr-8">
                  <h3 className="font-semibold text-sm text-[#131b2e] mb-1 flex items-center gap-2">
                    {tier.name}
                  </h3>
                  <p className="text-2xl text-[#0F172A] font-extrabold mb-2 tracking-tight">
                    ${tier.price}
                  </p>

                  <ul className="text-xs text-[#767586] space-y-1.5 font-medium">
                    {(tier.perks || []).map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-1.5 text-[#464554]">
                        <Check className="w-3.5 h-3.5 text-[#494bd6] shrink-0" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>

                  {tier.remainingSeats && tier.remainingSeats < 100 && (
                    <p className="text-[11px] text-[#dc2c4f] font-semibold mt-2.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Only {tier.remainingSeats} passes remaining at this rate
                    </p>
                  )}
                </div>
              </div>
            </label>
          );
        })}
      </div>

      {/* Ticket Quantity */}
      <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="font-semibold text-sm text-[#131b2e]">Quantity</span>
            <p className="text-[11px] text-[#767586]">Up to 8 tickets per order</p>
          </div>

          <div className="flex items-center gap-3 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] p-1 shadow-2xs">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="w-8 h-8 rounded flex items-center justify-center hover:bg-[#e2e7ff] text-[#464554] transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Decrease ticket count"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-sm w-5 text-center text-[#131b2e]">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(8, quantity + 1))}
              disabled={quantity >= 8}
              className="w-8 h-8 rounded flex items-center justify-center hover:bg-[#e2e7ff] text-[#464554] transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Increase ticket count"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main CTA Button */}
        <button
          onClick={() => onInitiateCheckout(selectedTier, quantity)}
          id="checkout-trigger-button"
          className="w-full bg-[#6366F1] text-white font-semibold text-lg px-6 py-4 rounded-xl border-b-[3px] border-[#4f52c1] hover:scale-[1.01] active:scale-[0.99] transition-transform active:border-b-0 active:translate-y-0.75 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          Get Tickets - ${rawSubtotal}
        </button>

        {/* Trust Badges */}
        <div className="mt-4 pt-3 flex items-center justify-center gap-4 text-[11px] text-[#767586]">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#065F46]" /> 256-bit Encrypted
          </span>
          <span>•</span>
          <span>Instant Digital Pass</span>
          <span>•</span>
          <span>Free Transfer</span>
        </div>
      </div>
    </div>
  );
};
