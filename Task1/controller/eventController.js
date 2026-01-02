import { ObjectId } from "mongodb";

export const createEvent = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const event = {
      type: "event",
      uid: 18, // static user id 
      name: req.body.name,
      tagline: req.body.tagline,
      schedule: req.body.schedule ? new Date(req.body.schedule) : null,
      description: req.body.description,
      files: {
        image: req.file ? req.file.path : null,
      },
      moderator: req.body.moderator,
      category: req.body.category,
      sub_category: req.body.sub_category,
      rigor_rank: Number(req.body.rigor_rank),
      attendees: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("events").insertOne(event);

    return res.status(201).json({
      event_id: result.insertedId,
    });
  } catch (error) {
    console.error("Create Event Error:", error);
    res.status(500).json({ message: "Failed to create event" });
  }
};

export const getEventById = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ message: "Event id is required" });
    }

    const event = await db.collection("events").findOne({
      _id: new ObjectId(id),
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
  } catch (error) {
    console.error("Get Event Error:", error);
    res.status(500).json({ message: "Failed to fetch event" });
  }
};

export const getLatestEvents = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const limit = parseInt(req.query.limit) || 5;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const events = await db
      .collection("events")
      .find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    res.status(200).json(events);
  } catch (error) {
    console.error("Get Latest Events Error:", error);
    res.status(500).json({ message: "Failed to fetch events" });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const { id } = req.params;

    const updateData = {
      ...req.body,
      updatedAt: new Date(),
    };

    if (req.file) {
      updateData.files = { image: req.file.path };
    }

    const result = await db.collection("events").updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({ message: "Event updated successfully" });
  } catch (error) {
    console.error("Update Event Error:", error);
    res.status(500).json({ message: "Failed to update event" });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const { id } = req.params;

    const result = await db.collection("events").deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("Delete Event Error:", error);
    res.status(500).json({ message: "Failed to delete event" });
  }
};
