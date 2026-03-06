import { personalInfo, experiences, education } from "../../data/data";

export default function About() {
  return (
    <section id="about" className="bg-[#0a0a0a] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p
          className="text-[#39FF14] text-xs tracking-[0.4em] uppercase mb-4"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          01 / About
        </p>

        <h2
          className="text-4xl md:text-6xl font-black text-white mb-16 tracking-tighter"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Who I Am
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — Bio */}
          <div>
            <p
              className="text-[#aaa] text-lg leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {personalInfo.bio}
            </p>

            <div className="border-l-2 border-[#39FF14] pl-6">
              <p className="text-[#555] text-sm mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>
                Currently studying at
              </p>
              <p className="text-white font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {education[0].institution}
              </p>
              <p className="text-[#39FF14] text-sm" style={{ fontFamily: "'Space Mono', monospace" }}>
                {education[0].degree}
              </p>
            </div>
          </div>

          {/* Right — Experience */}
          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <div key={i} className="group relative pl-6 border-l border-[#1e1e1e] hover:border-[#39FF14] transition-colors duration-300">
                <span
                  className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#39FF14] group-hover:scale-150 transition-transform duration-300"
                />
                <p className="text-[#555] text-xs tracking-widest uppercase mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>
                  {exp.period} — {exp.company}
                </p>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {exp.role}
                </h3>
                <p className="text-[#777] text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}