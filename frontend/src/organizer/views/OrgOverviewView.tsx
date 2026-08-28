import React from 'react';
import { EventData, Organization, Booking, OrgTab } from '../../types';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  ArrowUpRight, 
  Plus, 
  Ticket, 
  ExternalLink, 
  Share2, 
  Sparkles
} from 'lucide-react';

interface OrgOverviewViewProps {
  organization: Organization;
  events: EventData[];
  bookings: Booking[];
  onNavigateTab: (tab: OrgTab) => void;
  onCreateEvent: () => void;
  onEditEvent: (event: EventData) => void;
  onGetPublicLink: (event: EventData) => void;
  onViewPublicPage: (event: EventData) => void;
  onToggleCheckIn: (bookingId: string) => void;
}

export const OrgOverviewView: React.FC<OrgOverviewViewProps> = ({
  organization,
  events,
  bookings,
  onNavigateTab,
  onCreateEvent,
  onEditEvent,
  onGetPublicLink,
  onViewPublicPage,
  onToggleCheckIn
}) => {
  // Calculations
  const safeBookings = bookings || [];
  const safeEvents = events || [];

  const totalRevenue = safeBookings.reduce(
    (sum, b) => sum + (b.status !== 'Refunded' ? b.totalPaid : 0),
    0
  );
  const totalTicketsSold = safeBookings.reduce(
    (sum, b) => sum + (b.status !== 'Refunded' ? b.quantity : 0),
    0
  );
  const checkedInCount = safeBookings.filter((b) => b.checkedIn || b.status === 'Checked-In').length;
  
  const totalCapacity = safeEvents.reduce(
    (sum, ev) =>
      sum +
      (ev.ticketTiers || []).reduce(
        (tSum, t) => tSum + (t.totalCapacity || (t.remainingSeats ? t.remainingSeats + 50 : 100)),
        0
      ),
    0
  );

  const fillRate = totalCapacity > 0 ? Math.min(100, Math.round((totalTicketsSold / totalCapacity) * 100)) : 68;

  return (
    <div className="space-y-6">
      {/* Top Organization Header Welcome Banner */}
      <div className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-500/20 text-[#a5b4fc] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-400/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#818cf8]" /> Official Organizer Portal
              </span>
              <span className="text-slate-400 text-xs">• Verified Box Office</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {organization.name}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
              Real-time ticketing control, live admissions check-in, and attendee relationship management for your technology events.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('events')}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-xl border border-white/20 transition-all cursor-pointer"
            >
              Manage Summits ({events.length})
            </button>
            <button
              onClick={onCreateEvent}
              className="bg-[#6366F1] hover:bg-[#4f52c1] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-98"
            >
              <Plus className="w-4 h-4" />
              <span>Create Event</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Gross Sales */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Ticket Sales</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            ${totalRevenue.toLocaleString()}
          </p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold mt-2">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% vs last cycle</span>
          </div>
        </div>

        {/* Metric 2: Tickets Sold */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Tickets Booked</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#6366F1] flex items-center justify-center font-bold">
              <Ticket className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {totalTicketsSold} <span className="text-xs text-slate-400 font-normal">passes</span>
          </p>
          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium mt-2">
            <span>Across {events.length} active technology summits</span>
          </div>
        </div>

        {/* Metric 3: Checked In Attendees */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Admitted Check-Ins</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {checkedInCount} <span className="text-xs text-slate-400 font-normal">/ {bookings.length}</span>
          </p>
          <div className="flex items-center gap-1 text-[11px] text-blue-600 font-semibold mt-2">
            <span>{bookings.length > 0 ? Math.round((checkedInCount / bookings.length) * 100) : 0}% live attendance rate</span>
          </div>
        </div>

        {/* Metric 4: Capacity Fill Rate */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Venue Fill Capacity</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {fillRate}%
          </p>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-[#6366F1] h-full rounded-full transition-all duration-500"
              style={{ width: `${fillRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Split: Active Events Table (Left 7 cols) & Live Booking Stream (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Active Events Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900">Active Summits</h3>
              <p className="text-xs text-slate-500">Live ticket sales and status overview</p>
            </div>
            <button
              onClick={() => onNavigateTab('events')}
              className="text-xs font-bold text-[#6366F1] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {events.map((ev) => {
              const eventBookings = bookings.filter((b) => b.eventId === ev.id);
              const eventRev = eventBookings.reduce((sum, b) => sum + b.totalPaid, 0);

              return (
                <div
                  key={ev.id}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 hover:border-slate-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={ev.heroImage}
                      alt={ev.title}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-slate-900 truncate">
                        {ev.title}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {ev.startDate} • {ev.venueName}, {ev.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="font-extrabold text-sm text-slate-900">
                        ${eventRev.toLocaleString()}
                      </span>
                      <p className="text-[11px] text-slate-500">
                        {eventBookings.length} booking{eventBookings.length !== 1 ? 's' : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onGetPublicLink(ev)}
                        title="Get Public Link"
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#6366F1] hover:border-[#6366F1] transition-colors cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onViewPublicPage(ev)}
                        title="View Public Attendee Page"
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-400 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Booking Stream */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900">Recent Registrations</h3>
              <p className="text-xs text-slate-500">Latest ticket purchases & passes</p>
            </div>
            <button
              onClick={() => onNavigateTab('bookings')}
              className="text-xs font-bold text-[#6366F1] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Manifest</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {bookings.slice(0, 5).map((b) => (
              <div
                key={b.id}
                className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 truncate">{b.attendeeName}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                      b.checkedIn || b.status === 'Checked-In'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-indigo-100 text-indigo-800'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">
                    {b.quantity}x {b.tierName} • {b.bookingDate}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-bold text-slate-900">${b.totalPaid}</span>
                  <button
                    onClick={() => onToggleCheckIn(b.id)}
                    className="block text-[10px] font-semibold text-[#6366F1] hover:underline mt-0.5 cursor-pointer"
                  >
                    {b.checkedIn || b.status === 'Checked-In' ? 'Undo' : 'Check-In'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
