import { Router } from "express";
import { auth, authorize } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";

const router = Router();

router.post("/", auth, authorize("organizer"), eventController.createEvent);

const eventRoute = router;
export default eventRoute;
