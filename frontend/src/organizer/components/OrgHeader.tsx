import React from 'react';
import { Organization, OrgTab } from '../../types';
import { 
  Menu, 
  Search, 
  Bell, 
  ExternalLink, 
  Plus, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface OrgHeaderProps {
  activeTab: OrgTab;
  organization: Organization;
  onToggleMobileMenu: () => void;
  onCreateEvent: () => void;
  onViewPublicSite: () => void;
  searchTerm?: string;
  onSearchChange?: (val: string) => void;
}

export const OrgHeader: React.FC<OrgHeaderProps> = ({
  activeTab,
  organization,
  onToggleMobileMenu,
  onCreateEvent,
  onViewPublicSite,
  searchTerm,
  onSearchChange
}) => {
  const getTabHeading = () => {
    switch (activeTab) {
      case 'overview':
        return { title: 'Executive Overview', desc: 'Real-time booking metrics, gross revenue, and summit attendance' };
      case 'events':
        return { title: 'Events Management', desc: 'Create, edit, schedule, and publish technology summits' };
      case 'bookings':
        return { title: 'Attendee & Bookings Console', desc: 'Search ticket registrations, verify check-ins, and export manifest' };
      case 'tickets':
        return { title: 'Ticket Tiers & Capacity', desc: 'Configure pricing structures, inventory limits, and early-bird badges' };
      case 'settings':
        return { title: 'Organizer Profile', desc: 'Manage your organizer identity and contact details' };
      default:
        return { title: 'Organizer Panel', desc: 'EventPulse management center' };
    }
  };

  const { title, desc } = getTabHeading();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-2xs">
      {/* Left: Mobile Menu Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <span>Organizer Console</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#6366F1] font-semibold capitalize">{activeTab}</span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>
        </div>
      </div>

      {/* Right: Search, Notifications & Actions */}
      <div className="flex items-center gap-3">
        {onSearchChange && (
          <div className="hidden md:flex relative items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchTerm || ''}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Quick search..."
              className="w-48 lg:w-64 pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white transition-all text-slate-800"
            />
          </div>
        )}

        <button
          onClick={onViewPublicSite}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          title="Open live public attendee view"
        >
          <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
          <span>Public View</span>
        </button>

        <button
          onClick={onCreateEvent}
          className="flex items-center gap-1.5 bg-[#6366F1] hover:bg-[#4f52c1] text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-all shadow-xs cursor-pointer border border-indigo-600 active:scale-98"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Event</span>
        </button>
      </div>
    </header>
  );
};
