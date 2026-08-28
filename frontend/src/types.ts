export interface TicketTier {
  id: string;
  name: string;
  price: number;
  description?: string;
  badge?: string;
  perks?: string[];
  remainingSeats: number;
  totalCapacity: number;
}



export interface EventData {
  id: string;
  slug?: string;
  title: string;
  tagline?: string;
  category: string;

  startDate: string;
  endDate: string;
  timeRange: string;

  venueName: string;
  location: string;
  fullAddress: string;

  heroImage: string;

  aboutText: string[];
  ticketTiers: TicketTier[];
}


export interface Organization {
  id: string;
  name: string;
  slug: string;
  email: string;
  website?: string;
  description?: string;
}

export interface PurchasedTicket {
  id: string;
  eventId: string;
  eventTitle: string;
  tierId: string;
  tierName: string;
  pricePaid: number;
  quantity: number;
  attendeeName: string;
  attendeeEmail: string;
  attendeeCompany?: string;
  purchaseDate: string;
  eventDate: string;
  venueName: string;
  location: string;
  qrCodeData: string;
  seatZone: string;
  badgeColor: string;
}

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeeCompany: string;
  company?: string;
  discountApplied?: number;
  tierId: string;
  tierName: string;
  quantity: number;
  unitPrice: number;
  totalPaid: number;
  bookingDate: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'Pending' | 'Confirmed' | 'Cancelled' | 'Checked-In' | 'Refunded';
  checkedIn?: boolean;
  paymentMethod: string;
  ticketId: string;
  qrCodeData: string;
  attendeePhone?: string;
  items?: {
    ticketTierId: string;
    ticketTierName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }[];
  totalAmount?: number;
  paymentStatus?: 'PENDING' | 'PAID' | 'FAILED';
  createdAt?: string;
}
export type ActiveTab = 'event' | 'discover' | 'organizer';

export type OrgTab =
  | 'overview'
  | 'events'
  | 'bookings'
  | 'settings';


