import React, { useState } from 'react';
import { EventData, Booking } from '../../types';
import { 
  Plus, 
  Calendar, 
  MapPin, 
  Edit, 
  Trash2, 
  Share2, 
  Users, 
  ExternalLink, 
  DollarSign, 
  Ticket, 
  Search, 
  Filter, 
  CheckCircle2,
  Clock,
  Sparkles,
  Layers
} from 'lucide-react';

interface OrgEventsViewProps {
  events: EventData[];
  bookings: Booking[];
  onCreateEvent: () => void;
  onEditEvent: (event: EventData) => void;
  onDeleteEvent: (event: EventData) => void;
  onGetPublicLink: (event: EventData) => void;
  onViewBookings: (eventId: string) => void;
  onViewPublicPage: (event: EventData) => void;
}

export const OrgEventsView: React.FC<OrgEventsViewProps> = ({
  events,
  bookings,
  onCreateEvent,
  onEditEvent,
  onDeleteEvent,
  onGetPublicLink,
  onViewBookings,
  onViewPublicPage
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = ['All', 'Conference', 'Developer Summit', 'Spatial Design', 'Cloud & DevOps'];

  const filteredEvents = events.filter((ev) => {
    const matchesCategory = categoryFilter === 'All' || ev.category === categoryFilter;
    const matchesSearch =
      ev.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.venueName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Events & Summits Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Publish, edit dates, configure pricing tiers, and generate public registration links.
          </p>
        </div>

        <button
          onClick={onCreateEvent}
          className="bg-[#6366F1] hover:bg-[#4f52c1] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer active:scale-98"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Event</span>
        </button>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-8 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search summits by title, venue, or city..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#6366F1] focus:bg-white"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#6366F1] font-medium text-slate-800"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Events List Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredEvents.map((ev) => {
          const tiers = ev.ticketTiers || [];
          const eventBookings = (bookings || []).filter((b) => b.eventId === ev.id);
          const revenue = eventBookings.reduce((sum, b) => sum + (b.status !== 'Refunded' ? b.totalPaid : 0), 0);
          const ticketsSold = eventBookings.reduce((sum, b) => sum + (b.status !== 'Refunded' ? b.quantity : 0), 0);
          const totalRemaining = tiers.reduce((sum, t) => sum + (t.remainingSeats || 0), 0);
          const lowestPrice = tiers.length > 0
            ? tiers.reduce((min, t) => (t.price < min ? t.price : min), tiers[0]?.price || 0)
            : 0;

          return (
            <div
              key={ev.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all space-y-4"
            >
              {/* Event Main Header Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <img
                    src={ev.heroImage}
                    alt={ev.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-slate-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="bg-indigo-50 text-[#4648d4] text-[11px] font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                        {ev.category}
                      </span>
                      {ev.isOfficial && (
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5">
                          <CheckCircle2 className="w-3 h-3" /> Official
                        </span>
                      )}
                      <span className="text-slate-400 text-xs font-mono">ID: {ev.id}</span>
                    </div>

                    <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                      {ev.title}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#6366F1]" /> {ev.startDate} - {ev.endDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#6366F1]" /> {ev.venueName}, {ev.location}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Event Financial Overview */}
                <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 text-center sm:text-right shrink-0">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Revenue</span>
                    <span className="font-extrabold text-sm text-slate-900">${revenue.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Tickets Sold</span>
                    <span className="font-extrabold text-sm text-slate-900">{ticketsSold}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Starting At</span>
                    <span className="font-extrabold text-sm text-indigo-600">${lowestPrice}</span>
                  </div>
                </div>
              </div>

              {/* Ticket Tiers Breakdown Pills */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Ticket className="w-3.5 h-3.5 text-[#6366F1]" /> Tiers:
                  </span>
                  {ev.ticketTiers.map((tier) => (
                    <span
                      key={tier.id}
                      className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-lg border border-slate-200 font-medium"
                    >
                      {tier.name}: <strong>${tier.price}</strong> ({tier.remainingSeats ?? 100} left)
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onViewBookings(ev.id)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>View Bookings ({eventBookings.length})</span>
                  </button>

                  <button
                    onClick={() => onGetPublicLink(ev)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>Public Link</span>
                  </button>

                  <button
                    onClick={() => onEditEvent(ev)}
                    className="bg-indigo-50 hover:bg-indigo-100 text-[#4648d4] text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer border border-indigo-200/60"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Edit Event</span>
                  </button>

                  <button
                    onClick={() => onViewPublicPage(ev)}
                    className="bg-[#6366F1] hover:bg-[#4f52c1] text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
                  >
                    <span>Preview UI</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onDeleteEvent(ev)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Event"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredEvents.length === 0 && (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
            <Calendar className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="font-bold text-lg text-slate-900">No matching summits found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search criteria or click below to launch a new technology summit.
            </p>
            <button
              onClick={onCreateEvent}
              className="bg-[#6366F1] text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              + Create Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
