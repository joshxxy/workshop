import { projects } from "../../data/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0a0a0a] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-[#39FF14] text-xs tracking-[0.4em] uppercase mb-4"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          03 / Projects
        </p>

        <h2
          className="text-4xl md:text-6xl font-black text-white mb-16 tracking-tighter"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Selected Work
        </h2>

        <div className="grid md:grid-cols-3 gap-px bg-[#111]">
          {projects.map((project, i) => (
            <article
              key={i}
              className="group bg-[#0a0a0a] p-8 hover:bg-[#0d0d0d] transition-colors duration-300 relative overflow-hidden"
            >
              {/* Index number */}
              <span
                className="absolute top-6 right-8 text-5xl font-black text-[#111] group-hover:text-[#161616] transition-colors duration-300 select-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                0{i + 1}
              </span>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] text-[#39FF14] border border-[#39FF14]/30 px-2 py-0.5 tracking-widest uppercase"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3
                className="text-white text-xl font-bold mb-3 group-hover:text-[#39FF14] transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {project.title}
              </h3>

              <p
                className="text-[#666] text-sm leading-relaxed mb-8"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {project.description}
              </p>

              <a
                href={project.link}
                className="inline-flex items-center gap-2 text-xs text-[#555] hover:text-[#39FF14] transition-colors duration-200 tracking-widest uppercase group-hover:gap-4"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                View Project <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}