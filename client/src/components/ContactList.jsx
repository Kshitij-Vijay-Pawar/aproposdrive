import { useContacts } from "../context/ContactContext";

const ContactList = () => {
  const { contacts, removeContact, removeAllContacts, showForm } = useContacts();

  return (
    <div className="dataContainer">
      <button onClick={showForm}>Back to Form</button>
      <button onClick={removeAllContacts}>Delete All</button>

      {contacts.map((c) => (
        <div key={c._id} className="data">
          <p><strong>Name:</strong> {c.name}</p>
          <p><strong>Email:</strong> {c.email}</p>
          <p><strong>Phone:</strong> {c.phone}</p>

          <button onClick={() => removeContact(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
