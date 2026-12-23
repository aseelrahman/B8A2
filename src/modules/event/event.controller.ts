import type { Request, Response } from "express";
import {
  validateEventId,
  validationCreateEvent,
  validationUpdateEvent,
} from "./event.validation";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req: Request, res: Response) => {
  const payload = validationCreateEvent(req.body);
  const event = await eventService.createEventIntoDB(payload, req.user!.id);

  sendResponse(res, {
    statusCode: 201,
    message: "Event created successfully",
    data: event,
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const search = typeof req.query.search === "string" ? req.query.search : "";

  const events = await eventService.getAllEventsFromDB(search);

  sendResponse(res, {
    statusCode: 200,
    message: "Events retrieved successfully",
    data: events,
  });
};

const getSingleEvent = async (req: Request, res: Response) => {
  const id = validateEventId(req.params.id);
  const event = await eventService.getSingleEventFromDB(id);

  sendResponse(res, {
    statusCode: 200,
    message: "Event retrieved successfully",
    data: event,
  });
};

const updateEvent = async (req: Request, res: Response) => {
  const id = validateEventId(req.params.id);
  const payload = validationUpdateEvent(req.body);
  const event = await eventService.updateEventIntoDB(id, req.user!.id, payload);

  sendResponse(res, {
    statusCode: 200,
    message: "Event updated successfully",
    data: event,
  });
};

const deleteEvent = async (req: Request, res: Response) => {
  const id = validateEventId(req.params.id);
  const event = await eventService.deleteEventFromDB(id, req.user!.id);

  sendResponse(res, {
    statusCode: 200,
    message: "Event deleted successfully",
    data: event,
  });
};
export const eventController = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
};
