import React, { useState } from 'react';
import { EventData, Speaker } from '../../types';
import { 
  Info, 
  CalendarDays, 
  MapPin, 
  Sparkles, 
  Layers, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

interface AboutSectionProps {
  event: EventData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ event }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [expandedBio, setExpandedBio] = useState<string | null>(null);

  const activeDay = event.agendaDays && event.agendaDays.length > 0
    ? event.agendaDays[selectedDayIndex]
    : null;

  return (
    <div className="flex flex-col gap-12">
      {/* About this Event */}
      <section id="about-section">
        <h2 className="font-semibold text-2xl text-[#131b2e] mb-6 flex items-center gap-2 tracking-tight">
          <Info className="w-6 h-6 text-[#6366F1]" />
          About this Event
        </h2>
        <div className="prose prose-slate max-w-none text-base text-[#464554] space-y-4 leading-relaxed font-normal">
          {Array.isArray(event?.aboutText) ? (
            event.aboutText.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))
          ) : (
            <p>{event?.tagline || 'Welcome to the official event summit.'}</p>
          )}
        </div>

        {/* Quick Venue & Schedule Overview Chips */}
        {false && <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#e2e7ff] text-[#4648d4] flex items-center justify-center shrink-0">
              <CalendarDays className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-[#767586] font-medium">Duration</p>
              <p className="text-sm font-semibold text-[#131b2e]">3 Full Days</p>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#e2e7ff] text-[#4648d4] flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-[#767586] font-medium">Tracks</p>
              <p className="text-sm font-semibold text-[#131b2e]">4 Keynote Stages</p>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#D1FAE5] text-[#065F46] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-[#065F46] font-medium">Accreditation</p>
              <p className="text-sm font-semibold text-[#065F46]">CPD Certified</p>
            </div>
          </div>
        </div>}
      </section>

      {/* Featured Keynote Speakers Section */}
      {false && event.speakers && event.speakers.length > 0 && (
        <section id="speakers-section">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-2xl text-[#131b2e] tracking-tight">
                Featured Keynote Speakers
              </h2>
              <p className="text-sm text-[#767586] mt-0.5">
                Learn from global visionaries leading AI research and spatial hardware.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {event.speakers.map((speaker) => (
              <div
                key={speaker.id}
                onClick={() => setExpandedBio(expandedBio === speaker.id ? null : speaker.id)}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4.5 hover:border-[#6366F1]/50 hover:shadow-[0px_4px_12px_rgba(15,23,42,0.06)] transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={speaker.avatar}
                    alt={speaker.name}
                    className="w-14 h-14 rounded-xl object-cover border border-[#E2E8F0] shadow-xs group-hover:scale-105 transition-transform shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-base text-[#131b2e] group-hover:text-[#4648d4] transition-colors truncate">
                      {speaker.name}
                    </h3>
                    <p className="text-xs font-medium text-[#6366F1]">{speaker.role}</p>
                    <p className="text-xs text-[#767586] truncate">{speaker.company}</p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#E2E8F0]/70">
                  <p className="text-xs font-medium text-[#131b2e] line-clamp-1">
                    🎤 {speaker.topic}
                  </p>
                  {expandedBio === speaker.id && speaker.bio && (
                    <p className="text-xs text-[#464554] mt-2 pt-2 border-t border-dashed border-[#E2E8F0] leading-relaxed animate-in fade-in duration-200">
                      {speaker.bio}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-1 text-[11px] text-[#6366F1]">
                    <span>{expandedBio === speaker.id ? 'Hide bio' : 'Read bio'}</span>
                    {expandedBio === speaker.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Conference Agenda Schedule Tabs */}
      {false && event.agendaDays && event.agendaDays.length > 0 && (
        <section id="agenda-section">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-semibold text-2xl text-[#131b2e] tracking-tight">
                3-Day Conference Schedule
              </h2>
              <p className="text-sm text-[#767586] mt-0.5">
                Keynotes, hands-on masterclasses, and executive mixers.
              </p>
            </div>

            {/* Day Selector Pill Tabs */}
            <div className="flex items-center gap-1.5 bg-[#eaedff] p-1 rounded-xl">
              {event.agendaDays.map((day, idx) => (
                <button
                  key={day.day}
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedDayIndex === idx
                      ? 'bg-white text-[#4648d4] shadow-xs'
                      : 'text-[#464554] hover:text-[#131b2e]'
                  }`}
                >
                  {day.day}
                </button>
              ))}
            </div>
          </div>

          {activeDay && (
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] mb-4">
                <div>
                  <h3 className="font-bold text-base text-[#131b2e]">{activeDay.theme}</h3>
                  <p className="text-xs text-[#767586]">{activeDay.date}</p>
                </div>
                <span className="bg-[#eaedff] text-[#4648d4] text-xs font-semibold px-2.5 py-1 rounded-full">
                  {activeDay.schedule.length} Sessions
                </span>
              </div>

              <div className="space-y-3">
                {activeDay.schedule.map((item, i) => (
                  <div
                    key={i}
                    className="p-3.5 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#6366F1]/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#6366F1] bg-[#eaedff] px-2 py-1 rounded shrink-0">
                        {item.time}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-[#131b2e]">{item.title}</h4>
                        <p className="text-xs text-[#767586]">
                          Speaker: <span className="text-[#464554] font-medium">{item.speaker}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                      <span className="text-xs text-[#767586] flex items-center gap-1 bg-[#F8FAFC] px-2 py-1 rounded border border-[#E2E8F0]">
                        <MapPin className="w-3 h-3 text-[#6366F1]" /> {item.room}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          item.type === 'Keynote'
                            ? 'bg-[#eaedff] text-[#4648d4]'
                            : item.type === 'Workshop'
                            ? 'bg-[#D1FAE5] text-[#065F46]'
                            : item.type === 'Panel'
                            ? 'bg-[#ffdadb] text-[#b90538]'
                            : 'bg-[#F8FAFC] text-[#767586]'
                        }`}
                      >
                        {item.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Sponsors Showcase */}
      {event.sponsors && event.sponsors.length > 0 && (
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs">
          <p className="text-xs uppercase font-bold text-[#767586] tracking-wider text-center mb-5">
            Supported by Leading Tech Ecosystem Partners
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center justify-items-center">
            {event.sponsors.map((s, idx) => (
              <div
                key={idx}
                className="w-full py-2.5 px-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col items-center justify-center text-center hover:bg-[#e2e7ff]/30 transition-colors"
              >
                <span className="font-extrabold text-sm tracking-tight text-[#0F172A]">{s.logoText}</span>
                <span className="text-[10px] text-[#767586] mt-0.5">{s.tier.replace(' Sponsor', '')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
