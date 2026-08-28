import React, { useState } from 'react';
import { EventData, TicketTier } from '../../types';
import { 
  Check, 
  CheckCircle2,
} from 'lucide-react';

interface OrgTicketsPricingViewProps {
  events: EventData[];
  onSaveEvent: (updatedEvent: EventData) => void;
  onEditEvent: (event: EventData) => void;
}

export const OrgTicketsPricingView: React.FC<OrgTicketsPricingViewProps> = ({
  events,
  onSaveEvent,
  onEditEvent
}) => {
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const currentEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const handleUpdateTierField = (tierIndex: number, field: keyof TicketTier, value: any) => {
    if (!currentEvent) return;
    const updatedTiers = [...currentEvent.ticketTiers];
    updatedTiers[tierIndex] = { ...updatedTiers[tierIndex], [field]: value };
    const updatedEvent: EventData = { ...currentEvent, ticketTiers: updatedTiers };
    onSaveEvent(updatedEvent);

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  if (!currentEvent) {
    return <div className="p-8 text-center text-slate-500">No events found.</div>;
  }

  const tiers = currentEvent.ticketTiers || [];
  const totalSeats = tiers.reduce((s, t) => s + (t.remainingSeats || 0), 0);
  const avgPrice = tiers.length > 0
    ? Math.round(tiers.reduce((s, t) => s + t.price, 0) / tiers.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Ticket Types, Pricing & Inventory
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Configure tier prices, available seat capacities, and promotional badge highlights.
          </p>
        </div>

        {savedSuccess && (
          <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Pricing matrix synchronized!</span>
          </div>
        )}
      </div>

      {/* Event Selector Dropdown Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Active Summit:
          </span>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="text-xs font-bold px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] text-slate-900"
          >
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title} ({(ev.ticketTiers || []).length} Tiers)
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => onEditEvent(currentEvent)}
          className="text-xs font-bold text-[#6366F1] hover:underline cursor-pointer"
        >
          Open in Full Event Studio →
        </button>
      </div>

      {/* Quick Stats for this Event */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Available Seat Inventory</span>
          <p className="text-xl font-extrabold text-slate-900 mt-0.5">{totalSeats} passes</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Average Tier Price</span>
          <p className="text-xl font-extrabold text-indigo-600 mt-0.5">${avgPrice} USD</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Configured Tier Classes</span>
          <p className="text-xl font-extrabold text-slate-900 mt-0.5">{currentEvent.ticketTiers.length} tiers</p>
        </div>
      </div>

      {/* Tier Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {currentEvent.ticketTiers.map((tier, idx) => (
          <div
            key={tier.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4 hover:border-indigo-200 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-indigo-50 text-[#4648d4] px-2 py-0.5 rounded-full uppercase">
                  Tier {idx + 1}
                </span>
                <label className="flex items-center gap-1 text-xs text-slate-600 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tier.isPopular || false}
                    onChange={(e) => handleUpdateTierField(idx, 'isPopular', e.target.checked)}
                    className="rounded text-[#6366F1]"
                  />
                  <span>Popular</span>
                </label>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Pass Title
                </label>
                <input
                  type="text"
                  value={tier.name}
                  onChange={(e) => handleUpdateTierField(idx, 'name', e.target.value)}
                  className="w-full text-xs font-bold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={tier.price}
                    onChange={(e) => handleUpdateTierField(idx, 'price', Number(e.target.value))}
                    className="w-full text-xs font-extrabold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Remaining
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={tier.remainingSeats ?? 100}
                    onChange={(e) => handleUpdateTierField(idx, 'remainingSeats', Number(e.target.value))}
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Badge Chip (Optional)
                </label>
                <input
                  type="text"
                  value={tier.badge || ''}
                  onChange={(e) => handleUpdateTierField(idx, 'badge', e.target.value)}
                  placeholder="e.g. 20% Off, VIP"
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                />
              </div>

              {/* Perks Summary */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                  Included Benefits ({tier.perks.length}):
                </span>
                <ul className="space-y-1 text-xs text-slate-600">
                  {tier.perks.map((p, pIdx) => (
                    <li key={pIdx} className="flex items-center gap-1.5 truncate">
                      <span className="text-emerald-500 font-bold text-[10px]">✓</span>
                      <span className="truncate">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>Auto-saved to live registry</span>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
