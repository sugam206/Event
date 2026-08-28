import prisma from "../config/prisma.config.js";
import crypto, { randomUUID } from "crypto";

interface BookingItemInput {
  ticketTierId: string;
  quantity: number;
}

interface CreateBookingData {
  eventId: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  items: BookingItemInput[];
}

class BookingService {

 async createBooking(
  data: CreateBookingData
) {
  const {
    eventId,
    attendeeName,
    attendeeEmail,
    attendeePhone,
    items,
  } = data;

  if (!attendeeName || !attendeeEmail || !attendeePhone) {
    throw new Error("Attendee information is required");
  }

  if (!items || items.length === 0) {
    throw new Error("At least one ticket is required");
  }
const transactionUuid =
  `EVENT-${crypto.randomUUID()}`;
  return prisma.$transaction(async (tx) => {

    const event = await tx.event.findUnique({
      where: {
        id: eventId,
      },

      include: {
        ticketTiers: true,
      },
    });

    if (!event) {
      throw new Error("Event not found");
    }

    if (event.status !== "PUBLISHED") {
      throw new Error("Event is not available");
    }

    let totalAmount = 0;

    const bookingItems = [];

    // Keep track of how many tickets
    // each tier needs to sell.
    const quantityByTier = new Map<string, number>();

    for (const item of items) {

      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new Error("Invalid ticket quantity");
      }

      const ticketTier = event.ticketTiers.find(
        (tier) => tier.id === item.ticketTierId
      );

      if (!ticketTier) {
        throw new Error("Ticket type not found");
      }

      const currentQuantity =
        quantityByTier.get(item.ticketTierId) || 0;

      quantityByTier.set(
        item.ticketTierId,
        currentQuantity + item.quantity
      );
    }


    // Check inventory
    for (const [ticketTierId, quantity] of quantityByTier) {

      const ticketTier = event.ticketTiers.find(
        (tier) => tier.id === ticketTierId
      );

      if (!ticketTier) {
        throw new Error("Ticket type not found");
      }

      const remaining =
        ticketTier.totalCapacity -
        ticketTier.soldQuantity;

      if (quantity > remaining) {
        throw new Error(
          `${ticketTier.name} has only ${remaining} tickets remaining`
        );
      }
    }


    // Calculate price
    for (const item of items) {

      const ticketTier = event.ticketTiers.find(
        (tier) => tier.id === item.ticketTierId
      );

      if (!ticketTier) {
        throw new Error("Ticket type not found");
      }

      const totalPrice =
        Number(ticketTier.price) * item.quantity;

      totalAmount += totalPrice;

      bookingItems.push({
        ticketTierId: ticketTier.id,
        quantity: item.quantity,
        unitPrice: ticketTier.price,
        totalPrice,
      });
    }


    // Create booking
    const booking = await tx.booking.create({
      data: {
        eventId,
        transactionUuid: randomUUID(),
        attendeeName,
        attendeeEmail,
        attendeePhone,

        totalAmount,

        status: "PENDING",
        paymentStatus: "PENDING",

        items: {
          create: bookingItems,
        },
      },

      include: {
        items: {
          include: {
            ticketTier: true,
          },
        },
      },
    });


    // Update inventory
    for (const [ticketTierId, quantity] of quantityByTier) {

      await tx.ticketTier.update({
        where: {
          id: ticketTierId,
        },

        data: {
          soldQuantity: {
            increment: quantity,
          },
        },
      });
    }


    return booking;
  });
  
}
async getMyBookings(userId: string) {

  const organization =
    await prisma.organization.findUnique({
      where: {
        ownerId: userId,
      },
    });

  if (!organization) {
    throw new Error("Organization not found");
  }

  return prisma.booking.findMany({
    where: {
      event: {
        organizationId: organization.id,
      },
    },

    include: {
      event: {
        select: {
          id: true,
          title: true,
          slug: true,
        },
      },

      items: {
        include: {
          ticketTier: true,
        },
      },

      payment: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

async toggleCheckIn(bookingId: string, userId: string) {
  const organization = await prisma.organization.findUnique({
    where: { ownerId: userId },
  });

  if (!organization) throw new Error("Organization not found");

  const booking = await prisma.booking.findFirst({
    where: {
      id: bookingId,
      event: { organizationId: organization.id },
    },
  });

  if (!booking) throw new Error("Booking not found or access denied");

  const checkedIn = Boolean((booking as { checkedIn?: boolean }).checkedIn);

  return prisma.booking.update({
    where: { id: bookingId },
    data: { checkedIn: !checkedIn } as any,
  });
}

async deleteBooking(bookingId: string, userId: string) {
  const organization = await prisma.organization.findUnique({
    where: { ownerId: userId },
  });
  if (!organization) throw new Error("Organization not found");

  const booking = await prisma.booking.findFirst({
    where: { id: bookingId, event: { organizationId: organization.id } },
    include: { items: true },
  });
  if (!booking) throw new Error("Booking not found or access denied");

  return prisma.$transaction(async (tx) => {
    for (const item of booking.items) {
      await tx.ticketTier.update({
        where: { id: item.ticketTierId },
        data: { soldQuantity: { decrement: item.quantity } },
      });
    }
    await tx.payment.deleteMany({ where: { bookingId } });
    await tx.booking.delete({ where: { id: bookingId } });
    return { id: bookingId };
  });
}

async getPaidReceipt(bookingId: string, attendeeEmail?: string) {
  return prisma.booking.findFirst({
    where: {
      id: bookingId,
      paymentStatus: "PAID",
      ...(attendeeEmail ? { attendeeEmail: attendeeEmail.trim().toLowerCase() } : {}),
    },
    select: {
      id: true,
      attendeeName: true,
      attendeeEmail: true,
      totalAmount: true,
      event: {
        select: {
          id: true,
          title: true,
          startDate: true,
          endDate: true,
          venueName: true,
          location: true,
        },
      },
      items: {
        select: {
          quantity: true,
          ticketTier: { select: { name: true } },
        },
      },
    },
  });
}

async getPaidPassesByContact(attendeeEmail: string, attendeePhone: string) {
  return prisma.booking.findMany({
    where: {
      attendeeEmail: attendeeEmail.trim().toLowerCase(),
      attendeePhone: attendeePhone.trim(),
      paymentStatus: "PAID",
    },
    select: {
      id: true,
      attendeeName: true,
      attendeeEmail: true,
      totalAmount: true,
      event: {
        select: {
          title: true,
          startDate: true,
          endDate: true,
          venueName: true,
        },
      },
      items: {
        select: {
          quantity: true,
          ticketTier: { select: { name: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

async confirmBooking(bookingId: string, userId: string) {
  const organization = await prisma.organization.findUnique({
    where: { ownerId: userId },
  });
  if (!organization) throw new Error("Organization not found");

  const booking = await prisma.booking.findFirst({
    where: { id: bookingId, event: { organizationId: organization.id } },
  });
  if (!booking) throw new Error("Booking not found or access denied");
  if (booking.paymentStatus === "PAID") return booking;

  return prisma.$transaction(async (tx) => {
    await tx.payment.upsert({
      where: { bookingId },
      create: {
        bookingId,
        provider: "ESEWA",
        transactionId: `MANUAL-${bookingId}`,
        amount: booking.totalAmount,
        status: "PAID",
        paidAt: new Date(),
      },
      update: {
        provider: "ESEWA",
        transactionId: `MANUAL-${bookingId}`,
        amount: booking.totalAmount,
        status: "PAID",
        paidAt: new Date(),
      },
    });

    return tx.booking.update({
      where: { id: bookingId },
      data: { status: "CONFIRMED", paymentStatus: "PAID" },
    });
  });
}
  }

export default new BookingService();