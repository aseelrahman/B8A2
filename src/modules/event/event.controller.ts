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

export const eventController = {
  createEvent,
};
