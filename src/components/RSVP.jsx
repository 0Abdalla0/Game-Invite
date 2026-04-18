// ===============================
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";
export default function RSVP() {
  const [form, setForm] = useState({ name: "", attending: "yes" });

  const submit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "rsvps"), form);

    alert("Mission Accepted ✅");
  };

  return (
    <form onSubmit={submit} className="p-10 text-center">
      <input
        placeholder="Agent Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <select onChange={(e) => setForm({ ...form, attending: e.target.value })}>
        <option value="yes">Accept Mission</option>
        <option value="no">Decline</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}
