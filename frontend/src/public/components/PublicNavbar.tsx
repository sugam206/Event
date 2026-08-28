import React, { useState } from 'react';
import { ActiveTab, PurchasedTicket, Organization } from '../../types';
import { getPaidReceipt, recoverPaidPasses } from '../../api/booking.api';
import { 
  Ticket, 
  Bell, 
  User, 
  Compass, 
  HelpCircle,
  Menu, 
  X, 
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

interface PublicNavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  myTickets?: PurchasedTicket[];
  ticketsCount?: number;
  currentOrg?: Organization | null;
}

export const PublicNavbar: React.FC<PublicNavbarProps> = ({
  activeTab,
  setActiveTab,
  myTickets = [],
  ticketsCount,
  currentOrg
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [guestPasses, setGuestPasses] = useState<Array<{
    bookingId: string;
    attendeeEmail?: string;
    eventTitle: string;
    tierName: string;
    quantity: number;
    totalAmount: number;
    eventDate: string;
    venueName: string;
  }>>([]);
  const [passEmail, setPassEmail] = useState('');
  const [passPhone, setPassPhone] = useState('');
  const [lookupMessage, setLookupMessage] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    desc: string;
    time: string;
  }>>([]);

  const effectiveCount = ticketsCount !== undefined ? ticketsCount : (myTickets?.length || 0);

  const openProfile = () => {
    try {
      const stored = JSON.parse(localStorage.getItem('eventpulse_passes_v1') || '[]');
      setGuestPasses(Array.isArray(stored) ? stored : []);
    } catch {
      setGuestPasses([]);
    }
    setShowProfile(!showProfile);
    setShowNotifications(false);
  };
  const loadGuestActivity = async () => {
    try {
      const stored = JSON.parse(localStorage.getItem('eventpulse_passes_v1') || '[]');
      const pending = JSON.parse(sessionStorage.getItem('eventpulse_pending_pass') || 'null');
      const knownPasses = Array.isArray(stored) ? stored : [];
      const candidates = [
        ...knownPasses.map((pass) => pass.bookingId),
        ...(pending?.bookingId ? [pending.bookingId] : []),
      ].filter(Boolean).map((bookingId) => ({
        bookingId,
        email: pending?.bookingId === bookingId ? pending.attendeeEmail : undefined,
      }));
      const confirmed = await Promise.all(candidates.map(async ({ bookingId, email }) => {
        try {
          const response = await getPaidReceipt(bookingId, email);
          const value: any = response.data;
          return {
            bookingId: String(value?.id ?? bookingId),
            attendeeEmail: String(value?.attendeeEmail ?? email ?? ''),
            eventTitle: String(value?.event?.title ?? 'Event'),
            tierName: String(value?.items?.[0]?.ticketTier?.name ?? 'Ticket'),
            quantity: Number(value?.items?.[0]?.quantity ?? 0),
            totalAmount: Number(value?.totalAmount ?? 0),
            eventDate: value?.event?.startDate
              ? `${new Date(value.event.startDate).toLocaleDateString()} - ${new Date(value.event.endDate).toLocaleDateString()}`
              : '',
            venueName: String(value?.event?.venueName ?? ''),
          };
        } catch {
          return null;
        }
      }));
      const passes = confirmed.filter((pass): pass is NonNullable<typeof pass> => pass !== null);
      setGuestPasses(passes);
      localStorage.setItem('eventpulse_passes_v1', JSON.stringify(passes));
      setNotifications(passes.map((pass) => ({
        id: pass.bookingId,
        title: 'Payment confirmed',
        desc: `${pass.tierName} for ${pass.eventTitle} is ready in My Passes. Reference: ${pass.bookingId}`,
        time: 'Confirmed',
      })));
    } catch {
      setGuestPasses([]);
      setNotifications([]);
    }
  };

  const recoverPasses = async () => {
    setLookupMessage(null);
    if (!passEmail.trim() || !passPhone.trim()) {
      setLookupMessage('Enter the email and phone used during checkout.');
      return;
    }
    try {
      const response = await recoverPaidPasses(passEmail.trim(), passPhone.trim());
      const recovered = response.data.map((value: any) => ({
        bookingId: String(value?.id ?? ''),
        attendeeEmail: String(value?.attendeeEmail ?? passEmail.trim()),
        eventTitle: String(value?.event?.title ?? 'Event'),
        tierName: String(value?.items?.[0]?.ticketTier?.name ?? 'Ticket'),
        quantity: Number(value?.items?.[0]?.quantity ?? 0),
        totalAmount: Number(value?.totalAmount ?? 0),
        eventDate: value?.event?.startDate
          ? `${new Date(value.event.startDate).toLocaleDateString()} - ${new Date(value.event.endDate).toLocaleDateString()}`
          : '',
        venueName: String(value?.event?.venueName ?? ''),
      }));
      if (recovered.length === 0) {
        setLookupMessage('No paid passes found for those details.');
        return;
      }
      localStorage.setItem('eventpulse_passes_v1', JSON.stringify(recovered));
      setGuestPasses(recovered);
      setLookupMessage(`${recovered.length} pass${recovered.length === 1 ? '' : 'es'} recovered.`);
    } catch (error) {
      setLookupMessage(error instanceof Error ? error.message : 'Could not recover passes.');
    }
  };

  return (
    <nav className="bg-[#faf8ff] border-b border-[#E2E8F0] shadow-xs flex justify-between items-center w-full px-4 md:px-10 h-16 sticky top-0 z-50 transition-all">
      {/* Brand and Links */}
      <div className="flex items-center gap-6">
        <button 
          onClick={() => { setActiveTab('event'); }}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <span className="font-extrabold text-2xl tracking-tighter text-[#4648d4] group-hover:text-[#6366F1] transition-colors">
            EventPulse
          </span>
          <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#eaedff] text-[#4648d4]">
            Public
          </span>
        </button>

        <div className="hidden md:flex items-center gap-6 border-l border-[#E2E8F0] pl-6 h-8">
          <button
            onClick={() => setActiveTab('event')}
            className={`font-medium text-sm transition-colors flex items-center gap-1.5 ${
              activeTab === 'event'
                ? 'text-[#6366F1] font-semibold'
                : 'text-[#464554] hover:text-[#6366F1]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Featured Event
          </button>

          <button
            onClick={() => setActiveTab('discover')}
            className={`font-medium text-sm transition-colors flex items-center gap-1.5 ${
              activeTab === 'discover'
                ? 'text-[#6366F1] font-semibold'
                : 'text-[#464554] hover:text-[#6366F1]'
            }`}
          >
            <Compass className="w-4 h-4" />
            Discover Summits
          </button>

        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Notifications Popover */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
              void loadGuestActivity();
            }}
            className="p-2 text-[#464554] hover:text-[#131b2e] hover:bg-[#eaedff] rounded-full transition-colors relative cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#6366F1] rounded-full ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-4 z-50">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#E2E8F0]">
                <h4 className="font-bold text-sm text-[#131b2e]">Notifications</h4>
                <span className="text-[11px] text-[#6366F1] font-semibold">Mark all read</span>
              </div>
              <div className="space-y-3">
                {notifications.length > 0 ? notifications.map((item) => (
                  <div key={item.id} className="p-2 hover:bg-[#faf8ff] rounded-xl transition-colors">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-xs font-bold text-[#131b2e]">{item.title}</p>
                      <span className="text-[10px] text-[#767586] shrink-0">{item.time}</span>
                    </div>
                    <p className="text-xs text-[#464554] mt-0.5">{item.desc}</p>
                  </div>
                )) : (
                  <p className="px-2 py-3 text-xs text-[#767586]">No new activity yet.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Attendee Profile Menu */}
        <div className="relative">
          <button 
            onClick={openProfile}
            className="w-9 h-9 rounded-full bg-[#eaedff] border border-[#6366F1]/30 flex items-center justify-center text-[#4648d4] font-bold text-sm hover:ring-2 hover:ring-[#6366F1]/40 transition-all cursor-pointer overflow-hidden"
          >
            {currentOrg ? (
              <img src={currentOrg.avatar} alt="Org" className="w-full h-full object-cover" />
            ) : (
              <User className="w-4 h-4" />
            )}
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-3 z-50">
              <div className="p-2 border-b border-[#E2E8F0] mb-2">
                <p className="text-xs font-bold text-[#131b2e]">
                  {currentOrg ? currentOrg.name : 'Attendee Guest'}
                </p>
                <p className="text-[11px] text-[#767586]">
                  {currentOrg ? currentOrg.email : 'guest@eventpulse.tech'}
                </p>
              </div>

              <div className="space-y-1">
                <div className="border-t border-[#E2E8F0] pt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-bold text-[#131b2e]">
                      <Ticket className="h-4 w-4 text-[#6366F1]" /> My Passes
                    </span>
                    <span className="text-[10px] font-semibold text-[#767586]">{guestPasses.length}</span>
                  </div>
                  {guestPasses.length > 0 ? (
                    <div className="max-h-56 space-y-2 overflow-y-auto">
                      {guestPasses.map((pass) => (
                        <div key={pass.bookingId} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                          <p className="truncate text-xs font-bold text-[#131b2e]">{pass.eventTitle}</p>
                          <p className="text-[11px] text-[#464554]">{pass.tierName} x{pass.quantity}</p>
                          <p className="text-[10px] text-[#767586]">{pass.eventDate} · {pass.venueName}</p>
                          <p className="mt-1 text-[10px] font-semibold text-emerald-700">Paid · Ref {pass.bookingId}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#767586]">Your confirmed passes will appear here after payment.</p>
                  )}
                  <div className="mt-3 border-t border-[#E2E8F0] pt-3">
                    <p className="mb-2 text-[11px] font-semibold text-[#464554]">Recover passes</p>
                    <input
                      type="email"
                      value={passEmail}
                      onChange={(event) => setPassEmail(event.target.value)}
                      placeholder="Payment email"
                      className="mb-2 w-full rounded-lg border border-[#E2E8F0] px-2.5 py-2 text-xs outline-none focus:border-[#6366F1]"
                    />
                    <input
                      value={passPhone}
                      onChange={(event) => setPassPhone(event.target.value)}
                      placeholder="Checkout phone number"
                      className="mb-2 w-full rounded-lg border border-[#E2E8F0] px-2.5 py-2 text-xs outline-none focus:border-[#6366F1]"
                    />
                    <button
                      type="button"
                      onClick={() => void recoverPasses()}
                      className="mt-2 w-full rounded-lg border border-[#6366F1] px-3 py-2 text-xs font-semibold text-[#4648d4] hover:bg-[#f2f3ff]"
                    >
                      Recover All My Passes
                    </button>
                    {lookupMessage && <p className="mt-2 text-[10px] text-[#767586]">{lookupMessage}</p>}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#464554] hover:text-[#131b2e]"
          aria-label="Open menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-[#E2E8F0] shadow-xl p-4 flex flex-col gap-2 z-50">
          <button
            onClick={() => { setActiveTab('event'); setMobileMenuOpen(false); }}
            className={`text-left px-4 py-2.5 rounded-xl text-base font-medium flex items-center justify-between ${
              activeTab === 'event' ? 'bg-[#eaedff] text-[#4648d4]' : 'text-[#131b2e]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#6366F1]" />
              Featured Event
            </span>
          </button>
          
          <button
            onClick={() => { setActiveTab('discover'); setMobileMenuOpen(false); }}
            className={`text-left px-4 py-2.5 rounded-xl text-base font-medium flex items-center justify-between ${
              activeTab === 'discover' ? 'bg-[#eaedff] text-[#4648d4]' : 'text-[#131b2e]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#6366F1]" />
              Discover Summits
            </span>
          </button>

        </div>
      )}
    </nav>
  );
};
