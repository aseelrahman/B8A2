import express, { type Express, type Request, type Response } from "express";
import globalErrorHandler from "./middleware/error.middleware";
import notFound from "./middleware/notFound";
import authRoute from "./modules/auth/auth.route";
import eventRoute from "./modules/event/event.route";
import bookingRoute from "./modules/booking/booking.route";

const app: Express = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route.",
    author: "Aseel Rahman",
  });
});

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventRoute);
app.use("/api/v1/bookings", bookingRoute);

// 404 Error handler
app.use(notFound);

// Error handler: keep always in the end of all routes!
app.use(globalErrorHandler);

export default app;
