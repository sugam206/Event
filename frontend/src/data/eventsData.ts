import type { Booking, EventData, Organization } from '../types';

export const initialOrganization: Organization = {
	id: 'org-demo',
	name: 'EventPulse Organizer',
	slug: 'eventpulse-organizer',
	email: 'organizer@example.com',
	website: '',
	description: '',
};

export const primaryEvent: EventData = {
	id: 'demo-event',
	slug: 'demo-event',
	title: 'EventPulse Demo Event',
	tagline: 'A memorable event experience',
	category: 'Conference',
	startDate: '2026-06-15',
	endDate: '2026-06-15',
	timeRange: '9:00 AM - 5:00 PM',
	venueName: 'EventPulse Venue',
	location: 'Kathmandu',
	fullAddress: 'Kathmandu, Nepal',
	heroImage: '',
	aboutText: ['Welcome to the EventPulse demo event.'],
	ticketTiers: [
		{
			id: 'general-admission',
			name: 'General Admission',
			price: 1000,
			description: 'Standard event admission',
			remainingSeats: 100,
			totalCapacity: 100,
		},
	],
};

export const discoverEvents: EventData[] = [primaryEvent];
export const initialBookings: Booking[] = [];
