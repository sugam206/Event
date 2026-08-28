import React, { useState } from 'react';
import { EventData, TicketTier } from '../../types';
import { 
  Search, 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Ticket,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

interface DiscoverViewProps {
  events: EventData[];
  onSelectEvent: (event: EventData) => void;
  onQuickBuy: (event: EventData, tier: TicketTier) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  events,
  onSelectEvent,
  onQuickBuy
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All Cities');

  const categories = ['All', 'Conference', 'Developer Summit', 'Spatial Design', 'Cloud & DevOps'];
  const cities = ['All Cities', 'San Francisco, CA', 'San Jose, CA', 'Seattle, WA', 'Austin, TX'];

  const filteredEvents = events.filter((ev) => {
    const matchesSearch =
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || ev.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesCity =
      selectedCity === 'All Cities' || ev.location.toLowerCase().includes(selectedCity.toLowerCase());
    return matchesSearch && matchesCategory && matchesCity;
  });

  return (
    <div className="container mx-auto px-4 md:px-10 max-w-[1280px] py-10">
      {/* Top Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-[#6366F1] uppercase tracking-wider mb-2">
          <TrendingUp className="w-4 h-4" /> Global Tech Conferences & Meetups
        </div>
        <h1 className="font-extrabold text-3xl md:text-4xl text-[#131b2e] tracking-tight">
          Discover Technology Events
        </h1>
        <p className="text-[#464554] text-base mt-1 max-w-2xl">
          Browse verified AI, Spatial Computing, Cloud, and Developer conferences with real-time seat availability.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-xs mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[#767586] absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by topic, speaker, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#6366F1]"
            />
          </div>

          {/* City Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#6366F1] text-[#131b2e]"
            >
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Reset Filters button */}
          <div className="md:col-span-3 flex items-center justify-end">
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedCity('All Cities');
              }}
              className="text-xs font-semibold text-[#6366F1] hover:underline px-2 py-1 cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#6366F1] text-white shadow-xs'
                  : 'bg-[#F8FAFC] text-[#464554] border border-[#E2E8F0] hover:border-[#6366F1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((ev) => {
          const tiers = ev.ticketTiers || [];
          const startingPrice = tiers.length > 0 
            ? tiers.reduce((min, t) => (t.price < min ? t.price : min), tiers[0]?.price || 0)
            : 0;

          return (
            <div
              key={ev.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs hover:shadow-[0px_12px_32px_rgba(15,23,42,0.08)] transition-all hover:border-[#6366F1]/50 flex flex-col group"
            >
              {/* Event Image Banner with floating price */}
              <div className="relative h-48 w-full overflow-hidden bg-[#0F172A]">
                <img
                  src={ev.heroImage}
                  alt={ev.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="bg-[#494bd6] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                    {ev.category}
                  </span>
                  {ev.isOfficial && (
                    <span className="bg-white/30 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-full border border-white/30 flex items-center gap-0.5">
                      <CheckCircle className="w-3 h-3 text-white" /> Official
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <span className="bg-[#6366F1] text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                    From ${startingPrice}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-medium text-white/90 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#6366F1]" /> {ev.startDate} - {ev.endDate}
                  </p>
                </div>
              </div>

              {/* Event Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 
                    onClick={() => onSelectEvent(ev)}
                    className="font-bold text-lg text-[#131b2e] group-hover:text-[#4648d4] transition-colors line-clamp-2 cursor-pointer mb-2"
                  >
                    {ev.title}
                  </h3>
                  <p className="text-xs text-[#767586] line-clamp-2 leading-relaxed mb-4">
                    {ev.tagline}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#464554] mb-4 bg-[#F8FAFC] p-2.5 rounded-xl border border-[#E2E8F0]">
                    <MapPin className="w-4 h-4 text-[#6366F1] shrink-0" />
                    <span className="truncate">{ev.venueName}, {ev.location}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-[#E2E8F0]">
                    <button
                      onClick={() => onSelectEvent(ev)}
                      className="flex-1 bg-[#eaedff] hover:bg-[#6366F1] text-[#4648d4] hover:text-white font-semibold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        const fallbackTier: TicketTier = {
                          id: 'general-admission',
                          name: 'General Admission',
                          price: 99,
                          perks: ['Main Stage Access']
                        };
                        const popularTier = (tiers.find((t) => t.isPopular) || tiers[0]) || fallbackTier;
                        onQuickBuy(ev, popularTier);
                      }}
                      className="bg-[#6366F1] hover:bg-[#494bd6] text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors flex items-center gap-1 cursor-pointer shadow-xs"
                      title="Quick Buy Ticket"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>Book</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
