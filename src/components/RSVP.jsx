import { useState } from "react";
import emailjs from "emailjs-com";

export default function RSVP() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Enter name and email");
      return;
    }

    try {
      await emailjs.send(
        "service_7rd9jpv",
        "template_xn5eenh",
        {
          user_name: form.name,
          user_email: "abdallaelsayed318@gmail.com",
          to_email: form.email,
          event_title: "🎮 Mission Birthday",
          event_date: "June 1, 2026 - 8:00 PM",
          event_location: "Cairo, Egypt",
          map_link: "https://www.google.com/maps?q=30.0444,31.2357",
        },
        "Ja1B9KtKv2W44V-h-",
      );

      setSubmitted(true);
    } catch (msg) {
      console.error(msg);
      alert("Error sending email");
    }
  };

  // 🎉 SUCCESS SCREEN (replaces form)
  if (submitted) {
    return (
      <div className="text-center p-10 animate-fadeIn">
        <h1 className="text-4xl text-green-400 mb-4">✅ Mission Confirmed</h1>
        <p className="mb-6">Check your email for full mission details.</p>

        {/* 📅 Add to Calendar */}
        <a
          href="/event.ics"
          download
          className="px-6 py-3 bg-cyan-500 hover:bg-cyan-300 rounded-lg"
        >
          📅 Add to Calendar
        </a>
      </div>
    );
  }

  // 🎮 FORM
  return (
    <form onSubmit={submit} className="p-10 text-center space-y-4">
      <h2 className="text-2xl mb-4">Enter Mission Details</h2>

      <input
        placeholder="Agent Name"
        className="p-2 text-black rounded"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email"
        type="email"
        className="p-2 text-black rounded"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <button
        type="submit"
        className="px-6 py-2 bg-cyan-500 hover:bg-cyan-300 rounded"
      >
        Confirm Mission
      </button>
    </form>
  );
}
