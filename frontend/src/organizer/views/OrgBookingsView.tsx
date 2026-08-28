import React, { useState } from 'react';
import { Booking, EventData } from '../../types';
import { 
  Users, 
  Search,
  Download, 
  CheckCircle2, 
  Ticket, 
  DollarSign,
  Building2,
  Check,

} from 'lucide-react';

interface OrgBookingsViewProps {
  bookings: Booking[];
  events: EventData[];
  selectedEventIdFilter?: string | null;
  onToggleCheckIn: (bookingId: string) => void;
  onConfirmBooking: (bookingId: string) => void;
  onDeleteBooking: (bookingId: string) => void;
}

export const OrgBookingsView: React.FC<OrgBookingsViewProps> = ({
  bookings,
  events,
  selectedEventIdFilter,
  onToggleCheckIn
  , onConfirmBooking, onDeleteBooking
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [eventFilter, setEventFilter] = useState<string>(selectedEventIdFilter || 'All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [csvDownloaded, setCsvDownloaded] = useState(false);

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    if (eventFilter !== 'All' && b.eventId !== eventFilter) return false;
    if (statusFilter !== 'All' && b.status !== statusFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        b.attendeeName.toLowerCase().includes(q) ||
        b.attendeeEmail.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        (b.company && b.company.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Calculate totals
  const totalRevenue = filteredBookings.reduce((sum, b) => sum + (b.status !== 'Refunded' ? b.totalPaid : 0), 0);
  const totalTickets = filteredBookings.reduce((sum, b) => sum + (b.status !== 'Refunded' ? b.quantity : 0), 0);
  const checkedInCount = filteredBookings.filter((b) => b.checkedIn || b.status === 'Checked-In').length;

  // CSV Export
  const handleExportCSV = () => {
    const headers = ['Booking ID', 'Event', 'Attendee Name', 'Email', 'Company', 'Ticket Tier', 'Qty', 'Paid ($)', 'Status', 'Date'];
    const rows = filteredBookings.map((b) => [
      b.id,
      `"${b.eventTitle.replace(/"/g, '""')}"`,
      `"${b.attendeeName.replace(/"/g, '""')}"`,
      b.attendeeEmail,
      b.company || 'N/A',
      `"${b.tierName}"`,
      b.quantity,
      b.totalPaid,
      b.status,
      b.bookingDate
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `EventPulse_Bookings_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCsvDownloaded(true);
    setTimeout(() => setCsvDownloaded(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Bookings & Attendee Manifest
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time ticket ledger, on-site check-in verification, and attendee exports.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          {csvDownloaded ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
          <span>{csvDownloaded ? 'Exported CSV!' : 'Export CSV Manifest'}</span>
        </button>
      </div>

      {/* Summary KPI Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Filtered Revenue</span>
            <p className="text-xl font-extrabold text-slate-900">${totalRevenue.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Booked Passes</span>
            <p className="text-xl font-extrabold text-slate-900">{totalTickets} passes</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#6366F1] flex items-center justify-center font-bold">
            <Ticket className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Checked-In On Site</span>
            <p className="text-xl font-extrabold text-slate-900">
              {checkedInCount} / {filteredBookings.length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Search Box */}
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by attendee name, email, company, or ID..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#6366F1] focus:bg-white"
            />
          </div>

          {/* Event Filter */}
          <div className="sm:col-span-3">
            <select
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#6366F1] text-slate-800"
            >
              <option value="All">All Events ({events.length})</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="sm:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#6366F1] text-slate-800"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Checked-In">Checked-In</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">Attendee & Organization</th>
                <th className="py-3.5 px-4">Event & Pass Tier</th>
                <th className="py-3.5 px-4">Passes</th>
                <th className="py-3.5 px-4">Amount Paid</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Booking Date</th>
                <th className="py-3.5 px-4 text-right">Admissions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Attendee */}
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{b.attendeeName}</div>
                    <div className="text-[11px] text-slate-500">{b.attendeeEmail}</div>
                    {b.company && (
                      <div className="text-[10px] text-[#6366F1] font-semibold flex items-center gap-1 mt-0.5">
                        <Building2 className="w-2.5 h-2.5" /> {b.company}
                      </div>
                    )}
                  </td>

                  {/* Event & Tier */}
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-900 truncate max-w-45">
                      {b.eventTitle}
                    </div>
                    <div className="text-[11px] text-indigo-600 font-medium">{b.tierName}</div>
                    <div className="text-[10px] font-mono text-slate-400">Ref: {b.id}</div>
                  </td>

                  {/* Qty */}
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {b.quantity}x
                  </td>

                  {/* Total Paid */}
                  <td className="py-3.5 px-4">
                    <div className="font-extrabold text-slate-900">${b.totalPaid}</div>
                    {b.discountApplied && b.discountApplied > 0 ? (
                      <div className="text-[10px] text-emerald-600 font-semibold">-${b.discountApplied} off</div>
                    ) : null}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      b.checkedIn || b.status === 'Checked-In'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'Refunded'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-indigo-100 text-indigo-800'
                    }`}>
                      {(b.checkedIn || b.status === 'Checked-In') && <CheckCircle2 className="w-3 h-3" />}
                      {b.status}
                    </span>
                    <div className="mt-1 text-[10px] text-slate-500">
                      Payment: {b.paymentStatus === 'PAID' ? 'Paid' : b.paymentStatus === 'FAILED' ? 'Failed' : 'Pending'}
                    </div>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-[11px] text-slate-500 whitespace-nowrap">
                    {b.bookingDate}
                  </td>

                  {/* Action / Check In */}
                  <td className="py-3.5 px-4 text-right">
                    {b.paymentStatus !== 'PAID' && (
                      <button
                        onClick={() => onConfirmBooking(b.id)}
                        className="mr-2 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
                      >
                        Confirm Payment
                      </button>
                    )}
                    <button
                      onClick={() => onToggleCheckIn(b.id)}
                      disabled={b.paymentStatus !== 'PAID'}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        b.checkedIn || b.status === 'Checked-In'
                            ? 'bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200'
                            : 'bg-[#6366F1] hover:bg-[#4f52c1] text-white shadow-2xs'
                      }`}
                    >
                      {b.checkedIn || b.status === 'Checked-In' ? 'Checked-In ✓' : 'Admit & Check In'}
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete booking ${b.id}? This restores the ticket inventory.`)) {
                          onDeleteBooking(b.id);
                        }
                      }}
                      className="ml-2 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredBookings.length === 0 && (
            <div className="p-10 text-center space-y-2">
              <Users className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="font-bold text-sm text-slate-800">No booking registrations match your filter</p>
              <p className="text-xs text-slate-500">Try clearing your search term or selecting "All Events".</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
