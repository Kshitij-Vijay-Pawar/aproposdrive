import { useState } from "react";
import { useContacts } from "../context/ContactContext";

const ContactForm = () => {
  const { addContact, showData } = useContacts();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) {
      alert("All fields required");
      return;
    }
    addContact(form);
    setForm({ name: "", email: "", phone: "" });
  };

  return (
    <div className="contact-us">
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      />

      <div style={{ display: "flex", marginTop: "62px"}}>
        <button onClick={handleSubmit}>Add New Data</button>
        <button onClick={showData}>See All Data</button>
      </div>
    </div>
  );
};

export default ContactForm;
