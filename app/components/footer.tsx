import { personalInfo, navLinks } from "../../data/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#111] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p
              className="text-xl font-bold text-white mb-3 tracking-tighter"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              <span className="text-[#39FF14]">{"<"}</span>
              {personalInfo.name.split(" ")[0]}
              <span className="text-[#39FF14]">{"/>"}</span>
            </p>
            <p
              className="text-[#444] text-sm leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Data Analyst & BCA Data Science Student at SRM Institute of Science and Technology.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p
              className="text-[#333] text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#555] text-sm hover:text-[#39FF14] transition-colors duration-200"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="text-[#333] text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Reach Out
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-[#555] text-sm hover:text-[#39FF14] transition-colors duration-200"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#555] text-sm hover:text-[#39FF14] transition-colors duration-200"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#111] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-[#333] text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p
            className="text-[#333] text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}