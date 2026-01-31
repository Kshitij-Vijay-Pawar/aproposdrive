import { createContext, useContext, useEffect, useState } from "react";
import {
  getContacts,
  createContact,
  deleteContact,
  deleteAllContacts,
} from "../api/api";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [view, setView] = useState("form");

  // READ
  const fetchContacts = async () => {
    const res = await getContacts();
    setContacts(res.data);
  };

  // CREATE
  const addContact = async (data) => {
    await createContact(data);
    fetchContacts();
    setView("data");
  };

  // DELETE ONE
  const removeContact = async (id) => {
    await deleteContact(id);
    fetchContacts();
  };

  // DELETE ALL
  const removeAllContacts = async () => {
    await deleteAllContacts();
    setContacts([]);
  };


  // VIEW CONTROLS
  const showForm = () => setView("form");
  const showData = () => setView("data");

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <ContactContext.Provider
      value={{
        contacts,
        addContact,
        removeContact,
        removeAllContacts,

        view,
        showForm,
        showData,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};

// custom hook
export const useContacts = () => useContext(ContactContext);
