import mongoose from "mongoose";
import noteModel from "../../DB/models/note.model.js";


export const createNote = async (req, res) => {
  const note = await noteModel.create({
    title: req.body.title,
    content: req.body.content,
    userId: req.userId   
  });

  res.json(note);
};



export const getNoteById = async (req, res) => {
  const note = await noteModel.findOne({ 
    _id: req.params.id, 
    userId: req.userId   
  });

  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

export const getNoteByContent = async (req, res) => {
  const { content } = req.query;
  const note = await noteModel.findOne({ 
    content, 
    userId: req.userId 
  });

  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

export const getNotesWithUser = async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.userId);

    const notes = await noteModel.aggregate([
      { $match: { userId: userObjectId } },
      { $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      { $project: { title: 1, userId: 1, createdAt: 1, "user.email": 1 } }
    ]);

    if (!notes.length) {
      return res.status(404).json({ message: "No notes found for this user" });
    }

    res.json(notes);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


export const aggregateNotesByTitle = async (req, res) => {
  try {
    const { title } = req.query;

    const notes = await noteModel.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(req.userId) } },
      ...(title ? [{ $match: { title } }] : []),
      { $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      { $project: { title: 1, content: 1, createdAt: 1, "user.name": 1, "user.email": 1 } }
    ]);

    if (!notes.length) return res.status(404).json({ message: "No notes found for this user" });

    res.json(notes);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


export const deleteAllNotes = async (req, res) => {
  const result = await noteModel.deleteMany({ userId: req.userId });
  res.json({ message: `Deleted ${result.deletedCount} notes` });
};


export const updateNote = async (req, res) => {
  const note = await noteModel.findOneAndUpdate(
    { _id: req.params.noteId, userId: req.userId },
    req.body,
    { new: true }
  );
  res.json(note);
};


export const replaceNote = async (req, res) => {
  const note = await noteModel.findOneAndReplace(
    { _id: req.params.noteId, userId: req.userId },
    req.body,
    { new: true }
  );
  res.json(note);
};


export const updateAllTitles = async (req, res) => {
  await noteModel.updateMany({ userId: req.userId }, { title: req.body.title });
  res.json({ message: "Done" });
};


export const deleteNote = async (req, res) => {
  const note = await noteModel.findOneAndDelete({ _id: req.params.noteId, userId: req.userId });
  res.json(note);
};


export const paginate = async (req, res) => {
  const { page = 1, limit = 3 } = req.query;

  const notes = await noteModel.find({ userId: req.userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(notes);
};


export const aggregateNotes = async (req, res) => {
  const notes = await noteModel.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(req.userId) } },
    { $match: { title: req.query.title } },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    { $project: { title: 1, "user.name": 1, "user.email": 1 } }
  ]);

  res.json(notes);
};