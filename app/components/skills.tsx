"use client";
import { useEffect, useRef, useState } from "react";
import { skills } from "../../data/data";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span
          className="text-[#ccc] text-sm tracking-wider"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {name}
        </span>
        <span
          className="text-[#39FF14] text-xs"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {level}%
        </span>
      </div>
      <div className="h-1 bg-[#1a1a1a] w-full overflow-hidden">
        <div
          className="h-full bg-[#39FF14] transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
            boxShadow: "0 0 8px #39FF14",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const technical = skills.filter((s) => s.category === "Technical");
  const soft = skills.filter((s) => s.category === "Soft");

  return (
    <section id="skills" className="bg-[#050505] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-[#39FF14] text-xs tracking-[0.4em] uppercase mb-4"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          02 / Skills
        </p>

        <h2
          className="text-4xl md:text-6xl font-black text-white mb-16 tracking-tighter"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          What I Work With
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Technical */}
          <div>
            <p
              className="text-[#555] text-xs tracking-[0.3em] uppercase mb-8 border-b border-[#1a1a1a] pb-3"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Technical
            </p>
            <div className="flex flex-col gap-6">
              {technical.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 100} />
              ))}
            </div>
          </div>

          {/* Soft */}
          <div>
            <p
              className="text-[#555] text-xs tracking-[0.3em] uppercase mb-8 border-b border-[#1a1a1a] pb-3"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Soft Skills
            </p>
            <div className="flex flex-col gap-6">
              {soft.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 100} />
              ))}
            </div>

            {/* Tech badges */}
            <div className="mt-12">
              <p
                className="text-[#555] text-xs tracking-[0.3em] uppercase mb-4"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {["Python", "Pandas", "Matplotlib", "NumPy", "SQL", "Excel", "Power BI", "Jupyter"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 border border-[#222] text-[#555] text-xs hover:border-[#39FF14] hover:text-[#39FF14] transition-colors duration-200"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
