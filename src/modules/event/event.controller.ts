import type { Request, Response } from "express";
import { validationCreateEvent } from "./event.validation";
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
        data: events
    })
};
export const eventController = {
  createEvent,
  getAllEvents,
};
