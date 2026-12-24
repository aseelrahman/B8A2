import { Router } from "express";
import { auth } from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";

const router = Router();

router.post("/", auth, bookingController.createBooking);

const bookingRoute = router;
export default bookingRoute;
