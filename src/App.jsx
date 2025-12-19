import { useState } from "react";
import { useContactsStore } from "./store/useContactsStore";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const contacts = useContactsStore((s) => s.contacts);
  const addContact = useContactsStore((s) => s.addContact);
  const removeContact = useContactsStore((s) => s.removeContact);

  const handleAdd = () => {
    if (!name || !phone) return;

    addContact({
      id: Date.now(),
      name,
      phone,
    });

    setName("");
    setPhone("");
  };

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={handleAdd}>+</button>

      <ul>
        {contacts.map((c) => (
          <li key={c.id}>
            {c.name} — {c.phone}
            <button onClick={() => removeContact(c.id)}>удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
