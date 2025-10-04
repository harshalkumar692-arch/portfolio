
import '../Pages_css/Feedback.css'

import React, { useState } from "react";
import axios from "axios";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      
      await axios.post("https://formspree.io/f/mgvnyeql", formData);
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to send message");
    }
  };

  return (
    <div className="Contact">
        <h1>FEEDBACK</h1>
        <div className="form">
            <form
      onSubmit={handleSubmit}
     
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        
      />
      <select
        name="subject"
        value={formData.subject}
        onChange={handleChange}
        required
      >
        <option value="" disabled>
          -- Select Purpose --
        </option>
        <option value="Job">Job</option>
        <option value="Internship">Internship</option>
        <option value="Collaboration">Collaboration</option>
        <option value="Feedback">Feedback</option>
      </select>
      <textarea
        name="message"
        placeholder="Your valuable feedback"
        value={formData.message}
        onChange={handleChange}
        rows="5"
        required
      />
      <button type="submit">Send</button>
    </form>
        </div>
    </div>
  );
}

export default Feedback