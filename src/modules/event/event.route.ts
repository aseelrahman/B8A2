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

//update event
router.patch("/:id", auth, eventController.updateEvent);

//delete event
router.delete("/:id", auth, eventController.deleteEvent);

const eventRoute = router;
export default eventRoute;
