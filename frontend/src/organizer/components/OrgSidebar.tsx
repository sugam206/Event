import React from 'react';
import { Organization, OrgTab } from '../../types';
import { 
  BarChart3, 
  Calendar, 
  Users, 
  Ticket, 
  Settings, 
  ExternalLink, 
  LogOut, 
  Building2,
  ChevronRight,
  Plus
} from 'lucide-react';

interface OrgSidebarProps {
  activeTab: OrgTab;
  onSelectTab: (tab: OrgTab) => void;
  organization: Organization;
  eventsCount: number;
  bookingsCount: number;
  onCreateEvent: () => void;
  onViewPublicSite: () => void;
  onSignOut: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const OrgSidebar: React.FC<OrgSidebarProps> = ({
  activeTab,
  onSelectTab,
  organization,
  eventsCount,
  bookingsCount,
  onCreateEvent,
  onViewPublicSite,
  onSignOut,
  isOpenMobile,
  onCloseMobile
}) => {
  const navItems = [
    {
      id: 'overview' as OrgTab,
      label: 'Overview & KPIs',
      icon: BarChart3,
      badge: null
    },
    {
      id: 'events' as OrgTab,
      label: 'Events Manager',
      icon: Calendar,
      badge: eventsCount.toString()
    },
    {
      id: 'bookings' as OrgTab,
      label: 'Bookings & Attendees',
      icon: Users,
      badge: bookingsCount.toString()
    },
    {
      id: 'tickets' as OrgTab,
      label: 'Tickets & Pricing',
      icon: Ticket,
      badge: null
    },
    {
      id: 'settings' as OrgTab,
      label: 'Org Settings',
      icon: Settings,
      badge: null
    }
  ];

  return (
    <aside 
      className={`fixed lg:sticky top-0 left-0 h-screen z-40 w-64 bg-[#0F172A] text-slate-200 flex flex-col border-r border-slate-800 transition-transform duration-300 select-none ${
        isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-[#6366F1] to-[#818cf8] flex items-center justify-center text-white shadow-md font-extrabold text-lg">
            EP
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-white text-base tracking-tight">EventPulse</span>
              <span className="text-[10px] bg-[#6366F1]/20 text-[#a5b4fc] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider">
                Panel
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate max-w-32.5">
              {organization.name}
            </p>
          </div>
        </div>

        {onCloseMobile && (
          <button 
            onClick={onCloseMobile} 
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            ✕
          </button>
        )}
      </div>

      {/* Quick Action Button */}
      <div className="p-4">
        <button
          onClick={() => {
            onCreateEvent();
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full bg-[#6366F1] hover:bg-[#4f52c1] text-white font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer border border-indigo-400/30 active:scale-98"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Event</span>
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 space-y-1 py-1">
        <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Management Panel
        </div>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer group ${
                isActive
                  ? 'bg-[#6366F1] text-white shadow-sm font-bold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                }`} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isActive 
                    ? 'bg-white/20 text-white' 
                    : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Switcher & Profile Area */}
      <div className="p-3 border-t border-slate-800 space-y-2 bg-slate-950/40">
        {/* Switch to Public Site */}
        <button
          onClick={onViewPublicSite}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-[#818cf8] hover:bg-indigo-950/40 hover:text-indigo-200 transition-colors border border-indigo-900/40 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-[#818cf8]" />
            <span>View Public Website</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
        </button>

        {/* Organization Info & Logout */}
        <div className="flex items-center justify-between pt-1 px-1">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{organization.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{organization.email}</p>
            </div>
          </div>

          <button
            onClick={onSignOut}
            title="Sign out of Organizer Panel"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
