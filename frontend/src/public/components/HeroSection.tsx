import React, { useState } from 'react';
import { EventData } from '../../types';
import { Calendar, MapPin, ArrowRight, CheckCircle, Share2, Bookmark } from 'lucide-react';

interface HeroSectionProps {
  event: EventData;
  onGetTicketsClick: () => void;
  onScrollToTicketsClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  event,
  onGetTicketsClick,
}) => {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="relative w-full h-[614px] min-h-[460px] flex items-end pb-12 pt-24 bg-[#0F172A] overflow-hidden">
      {/* Background Image with Layered Gradient */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-60 transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url('${event.heroImage}')` }}
          role="img"
          aria-label={event.title}
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Top Floating Action Controls (Share / Save) */}
      <div className="absolute top-6 right-6 md:right-12 z-20 flex items-center gap-3">
        <button
          onClick={handleShare}
          className="bg-white/80 hover:bg-white backdrop-blur-md text-[#131b2e] px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm border border-white/60 transition-all cursor-pointer"
          title="Share Event Link"
        >
          <Share2 className="w-3.5 h-3.5 text-[#6366F1]" />
          {copied ? 'Link Copied!' : 'Share'}
        </button>

        <button
          onClick={() => setSaved(!saved)}
          className={`backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm border transition-all cursor-pointer ${
            saved
              ? 'bg-[#6366F1] text-white border-[#6366F1]'
              : 'bg-white/80 hover:bg-white text-[#131b2e] border-white/60'
          }`}
          title="Save to Wishlist"
        >
          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : 'text-[#6366F1]'}`} />
          {saved ? 'Saved' : 'Bookmark'}
        </button>
      </div>

      {/* Hero Content Container */}
      <div className="container mx-auto px-4 md:px-10 max-w-[1280px] relative z-10 flex flex-col md:flex-row justify-between items-end gap-8">
        {/* Left Column: Badges + Title + Tagline */}
        <div className="flex-1 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-[#494bd6] text-white font-semibold text-xs md:text-sm px-3.5 py-1 rounded-full uppercase tracking-widest shadow-sm">
              {event.category || 'CONFERENCE'}
            </span>
            {event.isOfficial && (
              <span className="bg-white/30 backdrop-blur-md text-[#0F172A] font-semibold text-xs md:text-sm px-3 py-1 rounded-full border border-white/40 shadow-sm flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#0F172A] fill-[#0F172A]/10" /> Official
              </span>
            )}
          </div>

          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#0F172A] mb-4 leading-tight tracking-tight">
            {event.title}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#464554] max-w-2xl mb-2 font-normal leading-relaxed">
            {event.tagline}
          </p>
        </div>

        {/* Right Column: Floating Quick Info & Action Card */}
        <div className="w-full md:w-auto md:min-w-[340px] flex flex-col gap-4 bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white/60 shadow-[0px_12px_32px_rgba(15,23,42,0.12)]">
          <div className="flex items-center gap-3.5 text-[#131b2e]">
            <div className="w-10 h-10 rounded-full bg-[#e2e7ff] flex items-center justify-center text-[#6366F1] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-[#131b2e]">{event.startDate} - {event.endDate?.replace('Oct ', '') || '16, 2026'}</p>
              <p className="text-xs text-[#767586]">{event.timeRange}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-[#131b2e]">
            <div className="w-10 h-10 rounded-full bg-[#e2e7ff] flex items-center justify-center text-[#6366F1] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-[#131b2e]">{event.venueName}</p>
              <p className="text-xs text-[#767586]">{event.location}</p>
            </div>
          </div>

          <button
            onClick={onGetTicketsClick}
            id="hero-get-tickets-button"
            className="mt-2 w-full bg-[#6366F1] text-white font-semibold text-sm px-6 py-3.5 rounded-xl border-b-[3px] border-[#4f52c1] hover:scale-[1.02] active:scale-[0.98] transition-all active:border-b-0 active:translate-y-[3px] shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Get Tickets</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
