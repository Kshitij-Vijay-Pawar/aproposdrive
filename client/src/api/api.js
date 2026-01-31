import axios from "axios";

const API = axios.create({
  //   baseURL: import.meta.env.VITE_BASE_URL ||"http://13.60.51.162:5001/api" || "http://localhost:5001/api", // backend later
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:5001/api",
});

// CRUD APIs
export const getContacts = () => API.get("/contacts");

export const createContact = (data) => API.post("/contacts", data);

export const deleteContact = (id) => API.delete(`/contacts/${id}`);

export const deleteAllContacts = () => API.delete("/contacts");
