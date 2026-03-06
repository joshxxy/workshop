"use client";
import { useState } from "react";
import { personalInfo } from "../../data/data";

type Status = "idle" | "loading" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setErrorMsg("Please fill in all fields.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        const data = await res.json();
        setErrorMsg(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-transparent border border-[#1e1e1e] text-white px-4 py-3 text-sm focus:outline-none focus:border-[#39FF14] transition-colors duration-200 placeholder-[#333]";

  return (
    <section id="contact" className="bg-[#050505] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-[#39FF14] text-xs tracking-[0.4em] uppercase mb-4"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          04 / Contact
        </p>

        <h2
          className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Let's Build Something
        </h2>
        <p
          className="text-[#555] text-sm mb-16 max-w-md"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          Open to analytics roles, freelance projects, and collaborations.
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            {[
              { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { label: "LinkedIn", value: "joshua-s", href: personalInfo.linkedin },
              { label: "Location", value: personalInfo.location, href: "#" },
            ].map((item) => (
              <div key={item.label} className="border-b border-[#111] pb-6">
                <p
                  className="text-[#444] text-xs tracking-widest uppercase mb-1"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  {item.label}
                </p>
                <a
                  href={item.href}
                  className="text-white hover:text-[#39FF14] transition-colors duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>

          {/* Mail Composer */}
          <div className="flex flex-col gap-4">
            {status === "sent" ? (
              <div className="border border-[#39FF14] p-8 text-center">
                <p
                  className="text-[#39FF14] text-lg mb-2"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  ✓ Message sent.
                </p>
                <p
                  className="text-[#555] text-sm"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  I'll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-xs text-[#444] hover:text-[#39FF14] transition-colors underline"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  disabled={status === "loading"}
                  className={inputClass}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                />
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  type="email"
                  disabled={status === "loading"}
                  className={inputClass}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  disabled={status === "loading"}
                  className={inputClass + " resize-none"}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                />

                {status === "error" && (
                  <p
                    className="text-red-500 text-xs"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    ✗ {errorMsg}
                  </p>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={status === "loading"}
                  className="w-full py-3 bg-[#39FF14] text-black font-bold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  {status === "loading" ? (
                    <>
                      <span className="w-3 h-3 border border-black border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}