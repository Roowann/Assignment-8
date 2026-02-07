import { Router } from "express";
import * as service from "./note.service.js";
import { auth } from "../../middleware/authenticate.js";

const noteRouter = Router();

//  Update all titles
noteRouter.patch("/all", auth, service.updateAllTitles);

//  Create note
noteRouter.post("/", auth, service.createNote);

//  Update note by ID
noteRouter.patch("/:noteId", auth, service.updateNote);

//  Replace note by ID
noteRouter.put("/replace/:noteId", auth, service.replaceNote);

//  Delete note by ID
noteRouter.delete("/:noteId", auth, service.deleteNote);

//  Paginate notes
noteRouter.get("/paginate-sort", auth, service.paginate);

//  Get note by content
noteRouter.get("/note-by-content", auth, service.getNoteByContent);

//  Get note by ID
noteRouter.get("/note-by-id/:id", auth, service.getNoteById);

//  Get notes with user info (title, userId, createdAt, email)
noteRouter.get("/note-with-user", auth, service.getNotesWithUser);

//  Aggregate notes by title with user info (name & email)
noteRouter.get("/aggregate", auth, service.aggregateNotesByTitle);

//  Delete all notes for logged-in user
noteRouter.delete("/", auth, service.deleteAllNotes);

export default noteRouter;