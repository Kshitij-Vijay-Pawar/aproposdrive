import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api", // backend later
});

// CRUD APIs
export const getContacts = () => API.get("/contacts");

export const createContact = (data) =>
  API.post("/contacts", data);

export const deleteContact = (id) =>
  API.delete(`/contacts/${id}`);

export const deleteAllContacts = () =>
  API.delete("/contacts");
