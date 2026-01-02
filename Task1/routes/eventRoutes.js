import express from "express";
import {
  createEvent,
  getEventById,
  getLatestEvents,
  updateEvent,
  deleteEvent,
} from "../controller/eventController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();
router.get("/events", (req, res, next) => {
  if (req.query.id){ 
    return getEventById(req, res);
  }
  return getLatestEvents(req, res);
});

router.post(
  "/events",
  upload.single("files[image]"),
  createEvent
);

router.put(
  "/events/:id",
  upload.single("files[image]"),
  updateEvent
);

router.delete("/events/:id", deleteEvent);

export default router;