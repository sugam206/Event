import prisma from "../config/prisma.config.js";

interface CreateTicketTier {
  name: string;
  price: number;
  description?: string;
  totalCapacity: number;
}

interface CreateEventData {
  title: string;
  slug: string;
  tagline?: string;
  category: string;
  description?: string;

  startDate: string;
  endDate: string;
  timeRange?: string;

  venueName: string;
  location: string;
  fullAddress: string;

  heroImage?: string;
  aboutText: string[];

  ticketTiers: CreateTicketTier[];
}

class EventService {

  async createEvent(
    userId: string,
    data: CreateEventData
  ) {

    // Find organizer
    const organization =
      await prisma.organization.findUnique({
        where: {
          ownerId: userId,
        },
      });

    if (!organization) {
      throw new Error(
        "Organization not found"
      );
    }

    // Check slug
    const existingEvent =
      await prisma.event.findUnique({
        where: {
          slug: data.slug,
        },
      });

    if (existingEvent) {
      throw new Error(
        "Event slug already exists"
      );
    }

    // Create event + ticket tiers
    const event =
      await prisma.event.create({
        data: {
          title: data.title,
          slug: data.slug,
          tagline: data.tagline??null,
          category: data.category,
          description: data.description??null,

          startDate: new Date(data.startDate),
          endDate: new Date(data.endDate),

          timeRange: data.timeRange??null,

          venueName: data.venueName,
          location: data.location,
          fullAddress: data.fullAddress,

          heroImage: data.heroImage??null,

          aboutText: data.aboutText,

          organizationId:
            organization.id,

          ticketTiers: {
            create: data.ticketTiers.map(
              (tier) => ({
                name: tier.name,
                price: tier.price,
                description:
                  tier.description??null,
                totalCapacity:
                  tier.totalCapacity,
              })
            ),
          },
        },

        include: {
          ticketTiers: true,
        },
      });

    return event;
  }


  async getMyEvents(userId: string) {

    const organization =
      await prisma.organization.findUnique({
        where: {
          ownerId: userId,
        },
      });

    if (!organization) {
      throw new Error(
        "Organization not found"
      );
    }

    return prisma.event.findMany({
      where: {
        organizationId:
          organization.id,
      },

      include: {
        ticketTiers: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  }


  async getEventById(
    eventId: string,
    userId?: string
  ) {

    const event =
      await prisma.event.findUnique({
        where: {
          id: eventId,
        },

        include: {
          ticketTiers: true,
        },
      });

    if (!event) {
      throw new Error(
        "Event not found"
      );
    }

    // If organizer is requesting it,
    // make sure they own it.
    if (userId) {

      const organization =
        await prisma.organization.findUnique({
          where: {
            ownerId: userId,
          },
        });

      if (
        !organization ||
        event.organizationId !== organization.id
      ) {
        throw new Error(
          "You do not have access to this event"
        );
      }
    }

    return event;
  }


  async updateEvent(
    eventId: string,
    userId: string,
    data: Partial<CreateEventData>
  ) {

    const organization =
      await prisma.organization.findUnique({
        where: {
          ownerId: userId,
        },
      });

    if (!organization) {
      throw new Error(
        "Organization not found"
      );
    }

    // Find event owned by this organization
    const existingEvent =
      await prisma.event.findFirst({
        where: {
          id: eventId,
          organizationId:
            organization.id,
        },
      });

    if (!existingEvent) {
      throw new Error(
        "Event not found or access denied"
      );
    }

    const updateData: any = {
      title: data.title,
      slug: data.slug,
      tagline: data.tagline,
      category: data.category,
      description: data.description,

      timeRange: data.timeRange,

      venueName: data.venueName,
      location: data.location,
      fullAddress: data.fullAddress,

      heroImage: data.heroImage,
      aboutText: data.aboutText,
    };

    if (data.startDate) {
      updateData.startDate =
        new Date(data.startDate);
    }

    if (data.endDate) {
      updateData.endDate =
        new Date(data.endDate);
    }

    // If ticket tiers are provided,
    // replace the current ones.
    if (data.ticketTiers) {

      await prisma.ticketTier.deleteMany({
        where: {
          eventId,
        },
      });

      updateData.ticketTiers = {
        create: data.ticketTiers.map(
          (tier) => ({
            name: tier.name,
            price: tier.price,
            description:
              tier.description,
            totalCapacity:
              tier.totalCapacity,
          })
        ),
      };
    }

    return prisma.event.update({
      where: {
        id: eventId,
      },

      data: updateData,

      include: {
        ticketTiers: true,
      },
    });
  }


  async deleteEvent(
    eventId: string,
    userId: string
  ) {

    const organization =
      await prisma.organization.findUnique({
        where: {
          ownerId: userId,
        },
      });

    if (!organization) {
      throw new Error(
        "Organization not found"
      );
    }

    const event =
      await prisma.event.findFirst({
        where: {
          id: eventId,
          organizationId:
            organization.id,
        },
      });

    if (!event) {
      throw new Error(
        "Event not found or access denied"
      );
    }

    return prisma.event.delete({
      where: {
        id: eventId,
      },
    });
  };
  async getPublicEvent(slug: string) {
  const event = await prisma.event.findUnique({
    where: {
      slug,
    },

    include: {
      ticketTiers: true,
    },
  });

  if (!event) {
    throw new Error("Event not found");
  }

  // Only published events should be visible publicly
  if (event.status !== "PUBLISHED") {
    throw new Error("Event is not available");
  }

  return event;
};
async publishEvent(
  eventId: string,
  userId: string
) {
  const organization =
    await prisma.organization.findUnique({
      where: {
        ownerId: userId,
      },
    });

  if (!organization) {
    throw new Error(
      "Organization not found"
    );
  }

  const event =
    await prisma.event.findFirst({
      where: {
        id: eventId,
        organizationId: organization.id,
      },
    });

  if (!event) {
    throw new Error(
      "Event not found or access denied"
    );
  }

  return prisma.event.update({
    where: {
      id: eventId,
    },

    data: {
      status: "PUBLISHED",
    },

    include: {
      ticketTiers: true,
    },
  });
}
}

export default new EventService();