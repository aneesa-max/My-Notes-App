import express from "express";
import { createNote, deleteNote, getNotes, updateNote, togglePin } from "../controllers/notesController.js";
import { AuthChecker } from "../middlewares/authMiddleware.js";



const noteRouter = express.Router();

noteRouter.post("/create", AuthChecker,createNote);
noteRouter.get("/get-notes",AuthChecker, getNotes);
noteRouter.put("/update-note/:id",AuthChecker, updateNote);
noteRouter.delete("/delete-note/:id",AuthChecker, deleteNote);
// New pin/unpin route
noteRouter.patch("/toggle-pin/:id", AuthChecker, togglePin);

export default noteRouter;