import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { useContacts } from "./context/ContactContext";

function App() {
    const { view } = useContacts();

  return (
    <>
      {view === "form" && <ContactForm />}
      {view === "data" && <ContactList />}
    </>
  );
}

export default App;
