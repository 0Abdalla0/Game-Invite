// ===============================
// 🧠 Admin Dashboard
// ===============================
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function Admin() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "rsvps"));
      setData(querySnapshot.docs.map((doc) => doc.data()));
    };

    fetchData();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">RSVP Dashboard</h1>
      {data.map((d, i) => (
        <div key={i} className="border p-4 mb-2">
          <p>{d.name}</p>
          <p>{d.attending}</p>
        </div>
      ))}
    </div>
  );
}
