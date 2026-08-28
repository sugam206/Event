import React from 'react';
import { EventData, TicketTier, PurchasedTicket, ActiveTab } from '../types';
import { PublicNavbar } from './components/PublicNavbar';
import { PublicFooter } from './components/PublicFooter';
import { PublicEventView } from './views/PublicEventView';
import { DiscoverView } from './views/DiscoverView';

interface PublicLayoutProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedEvent: EventData;
  onSelectEvent: (event: EventData) => void;
  events: EventData[];
  tickets: PurchasedTicket[];
  onPurchaseSuccess: (ticket: PurchasedTicket) => void;
  onTransferSuccess: (ticketId: string, newAttendee: { name: string; email: string }) => void;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  activeTab,
  setActiveTab,
  selectedEvent,
  onSelectEvent,
  events,
  tickets,
  onPurchaseSuccess,
  onTransferSuccess,
}) => {
  const handleQuickBuy = (event: EventData, tier: TicketTier) => {
    onSelectEvent(event);
    setActiveTab('event');
    setTimeout(() => {
      document.getElementById('ticket-selector-card')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#131b2e] font-sans antialiased selection:bg-[#6366F1]/20 selection:text-[#4648d4]">
      {/* Public Navigation Bar */}
      <PublicNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        myTickets={tickets || []}
        ticketsCount={tickets ? tickets.length : 0}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === 'event' && (
          <PublicEventView
            event={selectedEvent}
            onPurchaseSuccess={onPurchaseSuccess}
            onBrowseMore={() => setActiveTab('discover')}
          />
        )}

        {activeTab === 'discover' && (
          <DiscoverView
            events={events || []}
            onSelectEvent={(ev) => {
              onSelectEvent(ev);
              setActiveTab('event');
            }}
            onQuickBuy={handleQuickBuy}
          />
        )}

      </main>

      {/* Public Footer */}
      <PublicFooter
        onNavigateTab={setActiveTab}
      />
    </div>
  );
};
