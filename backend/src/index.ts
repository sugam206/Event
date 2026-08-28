import "dotenv/config";

import express from "express";
import cors from "cors";

import prisma from "./config/prisma.config.js";
import cookieParser from 'cookie-parser';

import authRoutes
  from "./routes/auth.routes.js";

import eventRoutes
  from "./routes/event.routes.js";
  import bookingRoutes
  from "./routes/booking.routes.js";
  import paymentRoutes
  from "./routes/payment.routes.js";

const app = express();

const PORT =
  process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "https://even-iccv.onrender.com",

    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "same-origin");
  next();
});

app.get("/", (_req, res) => {
  res.json({
    message:
      "Event & Ticket Booking API is running",
  });
});

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/events",
  eventRoutes
);
app.use(
  "/api/bookings",
  bookingRoutes
);
app.use(
  "/api/payments",
  paymentRoutes
);

const startServer = async () => {

  try {

    await prisma.$connect();

    console.log(
      "Database connected successfully"
    );

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });

  } catch (error) {

    console.error(error);

    await prisma.$disconnect();

    process.exit(1);
  }
};

startServer();
