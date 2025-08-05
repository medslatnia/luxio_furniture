"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form submitted:", form);

    // Show notification
    setSubmitted(true);

    // Clear form
    setForm({ name: "", email: "", message: "" });

    // Hide notification after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section className="py-16 px-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Send Us a Message</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="border p-3"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="border p-3"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          className="border p-3"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>

        <button
          type="submit"
          className="mt-6 bg-[#B88E2F] text-white px-6 py-3 rounded-md transition-transform duration-300 hover:scale-105 hover:bg-[#a87d28]"
        >
          Submit
        </button>

        {submitted && (
          <p className="text-green-600 mt-4 text-center font-medium">
            Message sent successfully!
          </p>
        )}
      </form>
    </section>
  );
}
