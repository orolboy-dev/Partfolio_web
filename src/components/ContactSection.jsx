import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState(""); // "", "loading", "success", "error"

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "1d949445-70ef-4f3e-baaa-cfc7e490623c",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-slate-900 mb-3">
        Let’s work together
      </h2>
      <p className="text-slate-500 text-lg mb-8">
        Send a message about your project or collaboration idea.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-400 mb-2"
          >
            Your name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-400 mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="email@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-slate-400 mb-2"
          >
            Message
          </label>
<textarea
  id="message"
  name="message"
  rows="5"
  maxLength={1000} // ixtiyoriy: belgi sonini ham cheklash (masalan, 1000 belgi)
  required
  value={formData.message}
  onChange={handleChange}
  placeholder="Write your message..."
  className="w-full min-h-[120px] max-h-[280px] resize-y px-4 py-3 rounded-xl border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
/>
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30 transition disabled:opacity-60 cursor-pointer"
        >
          {status === "loading" ? "Sending..." : "Send message"}
        </button>

        {status === "success" && (
          <p className="text-green-600 font-medium">
            Xabaringiz muvaffaqiyatli yuborildi!
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 font-medium">
            Xatolik yuz berdi. Iltimos, qaytadan urinib ko‘ring.
          </p>
        )}
      </form>
    </section>
  );
}