import React, { useState } from 'react';
import { EventData, Organization, Booking, OrgTab } from '../types';
import { OrgSidebar } from './components/OrgSidebar';
import { OrgHeader } from './components/OrgHeader';
import { OrgOverviewView } from './views/OrgOverviewView';
import { OrgEventsView } from './views/OrgEventsView';
import { OrgBookingsView } from './views/OrgBookingsView';
import { OrgTicketsPricingView } from './views/OrgTicketsPricingView';
import { OrgSettingsView } from './views/OrgSettingsView';
import { EventFormModal } from './components/EventFormModal';
import { DeleteEventModal } from './components/DeleteEventModal';
import { ShareLinkModal } from './components/ShareLinkModal';
import { OrgAuthModal } from './components/OrgAuthModal';

interface OrganizerPanelLayoutProps {
  organization: Organization;
  onUpdateOrganization: (org: Organization) => void;
  events: EventData[];
  onSaveEvent: (savedEvent: EventData) => void;
  onDeleteEvent: (eventId: string) => void;
  bookings: Booking[];
  onToggleCheckIn: (bookingId: string) => void;
  onConfirmBooking: (bookingId: string) => void;
  onDeleteBooking: (bookingId: string) => void;
  onViewPublicSite: () => void;
  onViewEventPublicPage: (event: EventData) => void;
  onSignOut: () => void;
  isLoggedIn: boolean;
}

export const OrganizerPanelLayout: React.FC<OrganizerPanelLayoutProps> = ({
  organization,
  onUpdateOrganization,
  events,
  onSaveEvent,
  onDeleteEvent,
  bookings,
  onToggleCheckIn,
  onConfirmBooking,
  onDeleteBooking,
  onViewPublicSite,
  onViewEventPublicPage,
  onSignOut,
  isLoggedIn
}) => {
  const [activeTab, setActiveTab] = useState<OrgTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Modals state
  const [isEventEditorOpen, setIsEventEditorOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<EventData | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<EventData | null>(null);

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [eventToShare, setEventToShare] = useState<EventData | null>(null);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [bookingsEventFilter, setBookingsEventFilter] = useState<string | null>(null);

  // Modal Handlers
  const handleOpenCreateEvent = () => {
    setEventToEdit(null);
    setIsEventEditorOpen(true);
  };

  const handleOpenEditEvent = (event: EventData) => {
    setEventToEdit(event);
    setIsEventEditorOpen(true);
  };

  const handleOpenDeleteEvent = (event: EventData) => {
    setEventToDelete(event);
    setIsDeleteModalOpen(true);
  };

  const handleOpenShareLink = (event: EventData) => {
    setEventToShare(event);
    setIsShareModalOpen(true);
  };

  const handleViewEventBookings = (eventId: string) => {
    setBookingsEventFilter(eventId);
    setActiveTab('bookings');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 font-sans antialiased selection:bg-[#6366F1]/20 selection:text-[#4648d4]">
      {/* Dark Sidebar Dashboard Navigation */}
      <OrgSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        organization={organization}
        eventsCount={events.length}
        bookingsCount={bookings.length}
        onCreateEvent={handleOpenCreateEvent}
        onViewPublicSite={onViewPublicSite}
        onSignOut={onSignOut}
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Panel Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Organizer Top Bar */}
        <OrgHeader
          activeTab={activeTab}
          organization={organization}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
          onCreateEvent={handleOpenCreateEvent}
          onViewPublicSite={onViewPublicSite}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {/* View Router */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <OrgOverviewView
              organization={organization}
              events={events}
              bookings={bookings}
              onNavigateTab={setActiveTab}
              onCreateEvent={handleOpenCreateEvent}
              onEditEvent={handleOpenEditEvent}
              onGetPublicLink={handleOpenShareLink}
              onViewPublicPage={onViewEventPublicPage}
              onToggleCheckIn={onToggleCheckIn}
            />
          )}

          {activeTab === 'events' && (
            <OrgEventsView
              events={events}
              bookings={bookings}
              onCreateEvent={handleOpenCreateEvent}
              onEditEvent={handleOpenEditEvent}
              onDeleteEvent={handleOpenDeleteEvent}
              onGetPublicLink={handleOpenShareLink}
              onViewBookings={handleViewEventBookings}
              onViewPublicPage={onViewEventPublicPage}
            />
          )}

          {activeTab === 'bookings' && (
            <OrgBookingsView
              bookings={bookings}
              events={events}
              selectedEventIdFilter={bookingsEventFilter}
              onToggleCheckIn={onToggleCheckIn}
              onConfirmBooking={onConfirmBooking}
              onDeleteBooking={onDeleteBooking}
            />
          )}

        

          {activeTab === 'settings' && (
            <OrgSettingsView
              organization={organization}
              onUpdateOrg={onUpdateOrganization}
            />
          )}
        </main>
      </div>

      {/* MODALS */}
      {isEventEditorOpen && (
        <EventFormModal
          isOpen={isEventEditorOpen}
          onClose={() => setIsEventEditorOpen(false)}
          eventToEdit={eventToEdit}
          onSaveEvent={onSaveEvent}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteEventModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          event={eventToDelete}
          bookingsCount={
            eventToDelete ? bookings.filter((b) => b.eventId === eventToDelete.id).length : 0
          }
          onConfirmDelete={onDeleteEvent}
        />
      )}

      {isShareModalOpen && (
        <ShareLinkModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          event={eventToShare}
          onViewPublicPage={onViewEventPublicPage}
        />
      )}

      {isAuthModalOpen && (
        <OrgAuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          currentOrg={organization}
          onAuthSuccess={onUpdateOrganization}
        />
      )}
    </div>
  );
};
