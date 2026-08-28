import type {
  Request,
  Response,
} from "express";

import EventService
  from "../services/event.service.js";

class EventController {

  async create(
    req: Request,
    res: Response
  ) {

    try {

      const userId =
        (req as any).userId;

      const event =
        await EventService.createEvent(
          userId,
          req.body
        );

      return res.status(201).json({
        message:
          "Event created successfully",
        data: event,
      });

    } catch (error) {

      console.error(error);

      return res.status(400).json({
        message:
          error instanceof Error
            ? error.message
            : "Failed to create event",
      });
    }
  }


  async getMyEvents(
    req: Request,
    res: Response
  ) {

    try {

      const userId =
        (req as any).userId;

      const events =
        await EventService.getMyEvents(
          userId
        );

      return res.status(200).json({
        data: events,
      });

    } catch (error) {

      return res.status(400).json({
        message:
          error instanceof Error
            ? error.message
            : "Failed to get events",
      });
    }
  }


  async getOne(
    req: Request,
    res: Response
  ) {

    try {

     const { id: eventId } = req.params;

if (typeof eventId !== "string") {
  return res.status(400).json({
    message: "A valid event ID is required",
  });
}

const event = await EventService.getEventById(eventId);

return res.status(200).json({
  data: event,
});

    } catch (error) {

      return res.status(404).json({
        message:
          error instanceof Error
            ? error.message
            : "Event not found",
      });
    }
  }


  async update(
    req: Request,
    res: Response
  ) {

    try {

     // ...existing code...

const { id: eventId } = req.params;

if (typeof eventId !== "string") {
  return res.status(400).json({
    message: "A valid event ID is required",
  });
}

const userId = (req as any).userId;

const event = await EventService.updateEvent(
  eventId,
  userId,
  req.body
);

// ...existing code...
      return res.status(200).json({
        message:
          "Event updated successfully",
        data: event,
      });

    } catch (error) {

      return res.status(400).json({
        message:
          error instanceof Error
            ? error.message
            : "Failed to update event",
      });
    }
  }


  async delete(
    req: Request,
    res: Response
  ) {

    try {

     // ...existing code...

const { id: eventId } = req.params;

if (typeof eventId !== "string") {
  return res.status(400).json({
    message: "A valid event ID is required",
  });
}

const userId = (req as any).userId;

await EventService.deleteEvent(eventId, userId);

return res.status(200).json({
  message: "Event deleted successfully",
});

// ...existing code...

      return res.status(200).json({
        message:
          "Event deleted successfully",
      });

    } catch (error) {

      return res.status(400).json({
        message:
          error instanceof Error
            ? error.message
            : "Failed to delete event",
      });
    }
  };
  async getPublicEvent(
  req: Request,
  res: Response
) {
  try {
    // ...existing code...

const { slug } = req.params;

if (typeof slug !== "string") {
  return res.status(400).json({
    message: "A valid event slug is required",
  });
}

const event = await EventService.getPublicEvent(slug);

return res.status(200).json({
  data: event,
});

// ...existing code...
  } catch (error) {
    return res.status(404).json({
      message:
        error instanceof Error
          ? error.message
          : "Event not found",
    });
  }
};
async publish(
  req: Request,
  res: Response
) {
 try {
  const { id: eventId } = req.params;

  if (typeof eventId !== "string") {
    return res.status(400).json({
      message: "A valid event ID is required",
    });
  }

  const userId = (req as any).userId;
  const event = await EventService.publishEvent(eventId, userId);

  return res.status(200).json({
    message: "Event published successfully",
    data: event,
  });
} catch (error) {
  return res.status(400).json({
    message: error instanceof Error
      ? error.message
      : "Failed to publish event",
  });
}
}
}

export default new EventController();