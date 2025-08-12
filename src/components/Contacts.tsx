import React, { useState } from "react";
import { IconTopologyStar3 } from "@tabler/icons-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../Firebase";  // Adjust path if needed
import toast from "react-hot-toast";
import { validateForm } from "./validateForm";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate fields
    const nameError = validateForm("name", formData.name);
    const emailError = validateForm("email", formData.email);
    const messageError = validateForm("message", formData.message);

    if (nameError || emailError || messageError) {
      toast.error(nameError || emailError || messageError);
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "contacts"), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        createdAt: new Date()
      });

      toast.success("✅ Your message has been sent!");

      // Clear the form inputs
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Firestore write error:", error);
      toast.error("❌ Failed to send message. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section
      id="Contact"
      className="min-h-screen bg-[#112240] text-white px-6 py-12"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-[#64FFDA] mb-8 border-b border-gray-600 pb-2">
          Contact Me
        </h2>
        <div className="text-3xl flex gap-2 items-center text-white font-semibold sm-mx:text-2xl xs-mx:text-xl">
          Let's Connect
          <IconTopologyStar3 className="w-10 text-primaryColor h-10 sm-mx:w-7 sm-mx:h-7" />
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-[#0A192F] p-6 rounded-lg shadow-lg"
        >
          <div>
            <label className="block text-sm mb-2">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full p-3 rounded bg-[#112240] text-white border border-[#64FFDA] focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full p-3 rounded bg-[#112240] text-white border border-[#64FFDA] focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Message</label>
            <textarea
              name="message"
              placeholder="Message"
              rows={5}
              className="w-full p-3 rounded bg-[#112240] text-white border border-[#64FFDA] focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#64FFDA] text-[#0A192F] px-6 py-3 rounded hover:bg-white hover:text-black transition-all font-semibold"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
