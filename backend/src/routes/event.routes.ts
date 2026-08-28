import { Router } from "express";

import EventController
  from "../controller/event.controller.js";

import AuthMiddleware
  from "../middleware/auth.middleware.js";

const router = Router();


// Create event
router.post(
  "/",
  AuthMiddleware.authenticate,
  EventController.create
);


// Organizer's events
router.get(
  "/my",
  AuthMiddleware.authenticate,
  EventController.getMyEvents
);

router.get(
  "/public/:slug",
  EventController.getPublicEvent
);
router.patch(
  "/:id/publish",
  AuthMiddleware.authenticate,
  EventController.publish
);
// Get single event
router.get(
  "/:id",
  EventController.getOne
);


// Update event
router.put(
  "/:id",
  AuthMiddleware.authenticate,
  EventController.update
);


// Delete event
router.delete(
  "/:id",
  AuthMiddleware.authenticate,
  EventController.delete
);

export default router;