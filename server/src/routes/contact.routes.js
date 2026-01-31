import express from "express";
import {
  getContacts,
  createContact,
  deleteContact,
  deleteAllContacts,
} from "../controllers/contact.controller.js";

const router = express.Router();

router.get("/", getContacts);
router.post("/", createContact);
router.delete("/:id", deleteContact);
router.delete("/", deleteAllContacts);

export default router;
