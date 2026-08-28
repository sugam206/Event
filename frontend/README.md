# Event & Ticket Booking Platform

A full-stack event booking platform where **organizers create and manage events**, while **visitors can book tickets without creating an account**.

## Features

* Organizer register/login with JWT
* Create, edit, delete, and publish events
* Create ticket types and set prices/capacity
* Public event pages
* Guest checkout
* eSewa payment
* Booking management
* PostgreSQL database with Prisma

## Tech Stack

**Frontend:** React, TypeScript
**Backend:** Node.js, Express, TypeScript
**Database:** PostgreSQL, Prisma
**Authentication:** JWT
**Payment:** eSewa

## Core Models

```text
User
Organization
Event
TicketTier
Booking
BookingItem
Payment
```

## Basic Flow

```text
Organizer
→ Create Event
→ Add Tickets
→ Publish

Visitor
→ View Event
→ Select Ticket
→ Checkout
→ eSewa
→ Booking Confirmation
```

## Setup

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```
