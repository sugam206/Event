import React, { useState } from 'react';
import { EventData, TicketTier, PurchasedTicket } from '../../types';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { TicketSelector } from '../components/TicketSelector';
import { CheckoutModal } from '../components/CheckoutModal';

interface PublicEventViewProps {
  event: EventData;
  onPurchaseSuccess: (ticket: PurchasedTicket) => void;
  onBrowseMore: () => void;
}

export const PublicEventView: React.FC<PublicEventViewProps> = ({
  event,
  onPurchaseSuccess,
  onBrowseMore
}) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const defaultTier: TicketTier = {
    id: 'general-admission',
    name: 'General Admission',
    price: 99,
    perks: ['Main Stage Access', 'Event Badge']
  };

  const [selectedCheckoutTier, setSelectedCheckoutTier] = useState<TicketTier>(
    (event?.ticketTiers && event.ticketTiers[0]) ? event.ticketTiers[0] : defaultTier
  );
  const [checkoutQuantity, setCheckoutQuantity] = useState(1);
  const handleInitiateCheckout = (
    tier: TicketTier,
    quantity: number
  ) => {
    setSelectedCheckoutTier(tier);
    setCheckoutQuantity(quantity);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="container mx-auto px-4 md:px-10 max-w-7xl py-6 sm:py-8">
      {/* Hero Banner with Countdown & Live Status */}
      <HeroSection 
        event={event} 
        onGetTicketsClick={() => {
          document.getElementById('ticket-selector-card')?.scrollIntoView({ behavior: 'smooth' });
        }} 
      />

      {/* Main Content Layout Grid: 8 Cols Left (Content) / 4 Cols Right (Ticket Selector) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8 lg:mt-12 items-start">
        {/* Event description */}
        <div className="lg:col-span-8 flex flex-col space-y-12">
          <AboutSection event={event} />
        </div>

        {/* Right Column: Interactive Ticket Selection & Direct Checkout */}
        <div className="lg:col-span-4">
          <TicketSelector
            event={event}
            onInitiateCheckout={handleInitiateCheckout}
          />
        </div>
      </div>

      {/* Checkout Modal Overlay */}
      {isCheckoutOpen && (
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          event={event}
          selectedTier={selectedCheckoutTier}
          quantity={checkoutQuantity}
          onPurchaseSuccess={(ticket) => {
            onPurchaseSuccess(ticket);
          }}
        />
      )}
    </div>
  );
};
