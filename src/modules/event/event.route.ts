import { Router } from "express";
import { auth, authorize } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";

const router = Router();

//create event
router.post("/", auth, authorize("organizer"), eventController.createEvent);

//get events
router.get("/", eventController.getAllEvents);

//get single event
router.get("/:id", eventController.getSingleEvent);

const eventRoute = router;
export default eventRoute;
