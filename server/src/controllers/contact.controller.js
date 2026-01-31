import Contact from "../models/Contact.model.js";

// GET all
export const getContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
};

// CREATE
export const createContact = async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ message: "All fields required" });
  }

  const contact = await Contact.create({ name, email, phone });
  res.status(201).json(contact);
};

// DELETE one
export const deleteContact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact deleted" });
};

// DELETE all
export const deleteAllContacts = async (req, res) => {
  await Contact.deleteMany();
  res.json({ message: "All contacts deleted" });
};
