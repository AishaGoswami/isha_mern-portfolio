// src/components/FloatingContact.tsx
import { useState, useRef, useEffect } from "react";
import { IconMessageCircle, IconX } from "@tabler/icons-react";

const FloatingContact = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", message: "" });
    setOpen(false);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-[#64FFDA] hover:bg-white text-[#0A192F] p-4 rounded-full shadow-lg transition-all z-50"
      >
        {open ? <IconX size={28} /> : <IconMessageCircle size={28} />}
      </button>

      {/* Sliding Panel */}
      <div
        ref={panelRef}
        className={`fixed bottom-20 right-6 w-80 sm:w-96 bg-[#0A192F] border border-[#64FFDA] rounded-xl shadow-lg transform transition-transform duration-300 z-50 ${
          open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <h3 className="text-xl font-semibold text-[#64FFDA] mb-2">Let's Connect</h3>

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full p-3 rounded bg-[#112240] text-white border border-[#64FFDA] focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-[#112240] text-white border border-[#64FFDA] focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Message"
            rows={4}
            className="w-full p-3 rounded bg-[#112240] text-white border border-[#64FFDA] focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-[#64FFDA] text-[#0A192F] py-2 rounded font-semibold hover:bg-white hover:text-black transition-all"
          >
            Send Message
          </button>
        </form>
      </div>
    </>
  );
};

export default FloatingContact;
