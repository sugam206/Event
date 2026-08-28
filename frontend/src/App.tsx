import React, { useState, useEffect } from 'react';
import { 
  EventData, 

  PurchasedTicket, 
  ActiveTab, 
  Organization, 
  Booking
} from './types';
import { PublicLayout } from './public/PublicLayout';
import { PaymentResultView } from './public/views/PaymentResultView';
import { OrganizerPanelLayout } from './organizer/OrganizerPanelLayout';
import { OrgAuthModal } from './organizer/components/OrgAuthModal';
import { getCurrentUser, logout } from './api/auth';
import { createEvent, deleteEvent, getMyEvents, getPublicEvent, publishEvent, updateEvent } from './api/event.api';
import { confirmBooking, deleteBooking, getMyBookings, toggleCheckIn } from './api/booking.api';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import {
  primaryEvent,
  discoverEvents as initialEvents,
  initialOrganization,
  initialBookings,
} from './data/eventsData';

const normalizeEvent = (value: any): EventData => ({
  ...value,
  id: String(value?.id ?? ''),
  slug: value?.slug || undefined,
  title: String(value?.title ?? 'Untitled event'),
  tagline: value?.tagline ?? undefined,
  category: String(value?.category ?? 'Conference'),
  startDate: value?.startDate
    ? new Date(value.startDate).toLocaleDateString()
    : '',
  endDate: value?.endDate
    ? new Date(value.endDate).toLocaleDateString()
    : '',
  timeRange: String(value?.timeRange ?? ''),
  venueName: String(value?.venueName ?? ''),
  location: String(value?.location ?? ''),
  fullAddress: String(value?.fullAddress ?? ''),
  heroImage: value?.heroImage || '',
  aboutText: Array.isArray(value?.aboutText) ? value.aboutText : [],
  ticketTiers: Array.isArray(value?.ticketTiers)
    ? value.ticketTiers.map((tier: any) => ({
    ...tier,
    id: String(tier?.id ?? `tier-${Date.now()}`),
    name: String(tier?.name ?? 'General Admission'),
    price: Number(tier.price),
    perks: Array.isArray(tier?.perks)
      ? tier.perks
      : tier?.description
        ? [tier.description]
        : [],
    totalCapacity: Number(tier.totalCapacity),
    remainingSeats: Number(tier.totalCapacity) - Number(tier.soldQuantity || 0),
  }))
    : [],
});

const normalizeBooking = (value: any): Booking => {
  const item = value?.items?.[0];
  return {
    id: String(value?.id ?? ''),
    eventId: String(value?.eventId ?? value?.event?.id ?? ''),
    eventTitle: String(value?.event?.title ?? value?.eventTitle ?? 'Event'),
    attendeeName: String(value?.attendeeName ?? ''),
    attendeeEmail: String(value?.attendeeEmail ?? ''),
    attendeeCompany: '',
    tierId: String(item?.ticketTierId ?? value?.tierId ?? ''),
    tierName: String(item?.ticketTier?.name ?? value?.tierName ?? 'Ticket'),
    quantity: Number(item?.quantity ?? value?.quantity ?? 0),
    unitPrice: Number(item?.unitPrice ?? value?.unitPrice ?? 0),
    totalPaid: Number(value?.totalAmount ?? value?.totalPaid ?? 0),
    bookingDate: value?.createdAt
      ? new Date(value.createdAt).toLocaleDateString()
      : String(value?.bookingDate ?? ''),
    status: value?.status === 'CONFIRMED'
      ? 'Confirmed'
      : value?.status === 'CANCELLED'
        ? 'Cancelled'
        : value?.status === 'PENDING'
          ? 'Pending'
          : value?.status ?? 'Pending',
    checkedIn: Boolean(value?.checkedIn),
    paymentMethod: value?.payment?.provider ?? 'eSewa',
    ticketId: String(value?.id ?? ''),
    qrCodeData: `EVENTPULSE:${value?.id ?? ''}`,
    paymentStatus: value?.paymentStatus,
  };
};

export default function App() {
  // Navigation State: 'event' | 'discover' | 'tickets' | 'support' | 'organizer'
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    window.location.pathname === '/organizer' ? 'organizer' : 'event'
  );
  const [paymentPath] = useState(() => window.location.pathname);

  const navigateTo = (tab: ActiveTab) => {
    const organizerPage = tab === 'organizer';
    const path = organizerPage ? '/organizer' : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setActiveTab(tab);
  };

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(window.location.pathname === '/organizer' ? 'organizer' : 'event');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  // Organization State with Persistence
  const [organization, setOrganization] = useState<Organization | null>(() => {
    return null;
  });

  useEffect(() => {
    try {
      if (organization) {
        localStorage.setItem('eventpulse_org_v1', JSON.stringify(organization));
      } else {
        localStorage.removeItem('eventpulse_org_v1');
      }
    } catch (e) {
      console.error('Error saving organization to localStorage', e);
    }
  }, [organization]);

  // Events State with Persistence
  const [allEvents, setAllEvents] = useState<EventData[]>(() => {
    try {
      const saved = localStorage.getItem('eventpulse_events_v1');
      return saved ? JSON.parse(saved) : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eventpulse_events_v1', JSON.stringify(allEvents));
    } catch (e) {
      console.error('Error saving events to localStorage', e);
    }
  }, [allEvents]);

  // Currently Selected Public Event
  const [selectedEvent, setSelectedEvent] = useState<EventData>(() => {
    return allEvents[0] || primaryEvent;
  });

  // Keep selectedEvent synchronized if updated in allEvents
  useEffect(() => {
    const updated = allEvents.find((e) => e.id === selectedEvent.id);
    if (updated) {
      setSelectedEvent(updated);
    }
  }, [allEvents]);

  useEffect(() => {
    if (!selectedEvent.slug) return;

    const loadPublicEvent = async () => {
      try {
        const response = await getPublicEvent(selectedEvent.slug as string);
        setSelectedEvent(normalizeEvent(response.data));
      } catch (error) {
        console.error('Failed to load public event', error);
      }
    };

    void loadPublicEvent();
  }, [selectedEvent.slug]);

  // Stored Attendee Purchased Tickets with Persistence
  const [myTickets, setMyTickets] = useState<PurchasedTicket[]>(() => {
    try {
      const saved = localStorage.getItem('eventpulse_tickets_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eventpulse_tickets_v1', JSON.stringify(myTickets));
    } catch (e) {
      console.error('Failed saving tickets to localStorage', e);
    }
  }, [myTickets]);

  // Bookings List State for Organizer Panel
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('eventpulse_bookings_v1');
      return saved ? JSON.parse(saved) : initialBookings;
    } catch {
      return initialBookings;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eventpulse_bookings_v1', JSON.stringify(bookings));
    } catch (e) {
      console.error('Failed saving bookings to localStorage', e);
    }
  }, [bookings]);

  useEffect(() => {
    const loadOrganizerData = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (!currentUser.organization) {
          setOrganization(null);
          return;
        }
        setOrganization(currentUser.organization as Organization);
      } catch (error) {
        setOrganization(null);
      }
    };

    void loadOrganizerData();
  }, []);

  useEffect(() => {
    if (!organization) return;

    const loadOrganizerRecords = async () => {
      try {
        const [eventsResponse, bookingsResponse] = await Promise.all([
          getMyEvents(),
          getMyBookings(),
        ]);
        setAllEvents(eventsResponse.data.map(normalizeEvent));
        setBookings((bookingsResponse.data ?? []).map(normalizeBooking));
      } catch (error) {
        console.error('Failed to load organizer data', error);
      }
    };

    void loadOrganizerRecords();

    const refreshTimer = window.setInterval(() => {
      void loadOrganizerRecords();
    }, 5000);

    return () => window.clearInterval(refreshTimer);
  }, [organization]);

  // Toast message state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // When an attendee purchases a ticket
  const handlePurchaseSuccess = (newTicket: PurchasedTicket) => {
    setMyTickets((prev) => [newTicket, ...prev]);

    // Create synchronized organizer booking entry
    const newBooking: Booking = {
      id: `BKG-${Date.now().toString().slice(-5)}`,
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      tierId: newTicket.tierId,
      tierName: newTicket.tierName,
      attendeeName: newTicket.attendeeName,
      attendeeEmail: newTicket.attendeeEmail,
      attendeeCompany: newTicket.attendeeCompany || 'Independent Attendee',
      quantity: newTicket.quantity,
      unitPrice: newTicket.pricePaid / (newTicket.quantity || 1),
      totalPaid: newTicket.pricePaid,
      bookingDate: 'Just Now',
      status: 'Confirmed',
      paymentMethod: `Credit Card (Pass #${newTicket.id.slice(-5)})`,
      ticketId: newTicket.id,
      qrCodeData: newTicket.qrCodeData
    };

    setBookings((prev) => [newBooking, ...prev]);
    showToast(`🎉 Order confirmed! Ticket pass for ${newTicket.tierName} generated.`);
  };

  // Reassign / transfer ticket
  const handleTransferTicket = (
    ticketId: string,
    newAttendee: { name: string; email: string }
  ) => {
    setMyTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              attendeeName: newAttendee.name,
              attendeeEmail: newAttendee.email,
              qrCodeData: `EVENTPULSE:TRANSFER:${ticketId}:${newAttendee.name.replace(/\s+/g, '-')}`
            }
          : t
      )
    );
    showToast(`✓ Ticket ${ticketId} reassigned to ${newAttendee.name}`);
  };

  // Organizer: Save event (create or edit)
  const handleSaveEvent = async (savedEvent: EventData) => {
    const exists = allEvents.some((e) => e.id === savedEvent.id);
    const payload = {
      ...savedEvent,
      slug: savedEvent.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      startDate: new Date(savedEvent.startDate).toISOString(),
      endDate: new Date(savedEvent.endDate).toISOString(),
      ticketTiers: savedEvent.ticketTiers.map((tier) => ({
        name: tier.name,
        price: tier.price,
        description: tier.description ?? null,
        totalCapacity: tier.totalCapacity,
      })),
    };

    try {
      const savedResponse = exists
        ? await updateEvent(savedEvent.id, payload)
        : await createEvent(payload);
      const response = await publishEvent(savedResponse.data.id);
      const event = normalizeEvent(response.data);
      if (!event.id) {
        throw new Error('The server returned an invalid event.');
      }
      setAllEvents((prev) => exists
        ? prev.map((item) => (item.id === event.id ? event : item))
        : [event, ...prev]);
      setSelectedEvent(event);
      showToast(exists ? `✓ Saved changes for "${event.title}".` : `🚀 Created event "${event.title}"!`);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Failed to save event.');
    }
  };

  // Organizer: Delete event
  const handleConfirmDeleteEvent = async (eventId: string) => {
    try {
      await deleteEvent(eventId);
      const remaining = allEvents.filter((e) => e.id !== eventId);
      setAllEvents(remaining);
      if (selectedEvent.id === eventId) setSelectedEvent(remaining[0] || primaryEvent);
      showToast(`🗑️ Event removed from organizer console.`);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Failed to delete event.');
    }
  };

  // Organizer: Toggle Check-in status
  const handleToggleCheckIn = async (bookingId: string) => {
    try {
      const response = await toggleCheckIn(bookingId);
      setBookings((prev) => prev.map((booking) => booking.id === bookingId
        ? { ...booking, checkedIn: response.data.checkedIn }
        : booking));
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Failed to update check-in status.');
    }
  };

  const handleConfirmBooking = async (bookingId: string) => {
    try {
      const response = await confirmBooking(bookingId);
      const confirmed = normalizeBooking(response.data);
      setBookings((prev) => prev.map((booking) => booking.id === bookingId ? confirmed : booking));
      showToast('Booking confirmed manually.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Failed to confirm booking.');
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    try {
      await deleteBooking(bookingId);
      setBookings((prev) => prev.filter((booking) => booking.id !== bookingId));
      showToast('Booking and attendance record deleted.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Failed to delete booking.');
    }
  };

  if (paymentPath === '/payment/success' || paymentPath === '/payment/failed') {
    return (
      <PaymentResultView
        successful={paymentPath === '/payment/success'}
        bookingId={new URLSearchParams(window.location.search).get('bookingId')}
        onReturnHome={() => navigateTo('event')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#131b2e] font-sans antialiased">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#131b2e] text-white px-5 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3 animate-in slide-in-from-top-4 fade-in duration-300">
          <Sparkles className="w-5 h-5 text-[#D1FAE5]" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* RENDER VIEW: Public UI vs Organizer Dashboard Panel */}
      {activeTab === 'organizer' ? (
        organization ? (
          <OrganizerPanelLayout
            organization={organization}
            onUpdateOrganization={setOrganization}
            events={allEvents}
            onSaveEvent={handleSaveEvent}
            onDeleteEvent={handleConfirmDeleteEvent}
            bookings={bookings}
            onConfirmBooking={handleConfirmBooking}
            onDeleteBooking={handleDeleteBooking}
            onToggleCheckIn={handleToggleCheckIn}
            onViewPublicSite={() => navigateTo('event')}
            onViewEventPublicPage={(ev) => {
              setSelectedEvent(ev);
              navigateTo('event');
            }}
            onSignOut={() => {
              void logout().catch(() => undefined);
              setOrganization(null);
              showToast('Signed out of organizer console.');
            }}
            isLoggedIn={true}
          />
        ) : (
          <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-3xl max-w-md w-full text-center space-y-4 shadow-2xl border border-slate-200">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-[#6366F1] flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Organizer Panel Sign In</h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Log in or register your organization to access event publishing, ticket pricing configuration, and live attendee check-in tools.
              </p>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="w-full py-3 bg-[#6366F1] hover:bg-[#4f52c1] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Sign In / Register Organization
              </button>
              <button
                onClick={() => navigateTo('event')}
                className="block w-full text-xs font-semibold text-slate-500 hover:text-slate-900 pt-2 cursor-pointer"
              >
                ← Return to Attendee Experience
              </button>
            </div>
          </div>
        )
      ) : (
        <PublicLayout
          activeTab={activeTab}
          setActiveTab={navigateTo}
          selectedEvent={selectedEvent}
          onSelectEvent={setSelectedEvent}
          events={allEvents}
          tickets={myTickets}
          onPurchaseSuccess={handlePurchaseSuccess}
          onTransferSuccess={handleTransferTicket}
        />
      )}

      {/* Global Auth Modal for Organizer */}
      {isAuthModalOpen && (
        <OrgAuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          currentOrg={organization || initialOrganization}
          onAuthSuccess={(org) => {
            setOrganization(org);
            setIsAuthModalOpen(false);
            navigateTo('organizer');
            showToast(`Welcome to ${org.name} Panel!`);
          }}
        />
      )}
    </div>
  );
}
