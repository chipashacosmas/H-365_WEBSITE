import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Shield, Terminal, Zap, Database, Search, Code } from "lucide-react";
import Footer from "../components/Footer";

/* ──────────────────────────────────────────────
   PORTFOLIO PAGE — Cybersecurity Showcase
   ────────────────────────────────────────────── */
export default function Portfolio() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen pt-24">
      <PortfolioHero />
      <ProjectGrid />
      <TechnicalSkills />
      <Footer />
    </main>
  );
}

function PortfolioHero() {
  return (
    <section className="px-6 py-12 border-b border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        <h1 className="heading-font text-[#f5f5f5] text-5xl md:text-8xl mb-4">
          PROJECT_ <span className="text-[#d9ff3d]">ARCHIVE</span>
        </h1>
        <p className="text-[#737373] max-w-2xl text-sm md:text-base uppercase tracking-widest italic">
          // Digital forensics, penetration testing, and automated security
          solutions.
        </p>
      </div>
    </section>
  );
}

function ProjectGrid() {
  const projects = [
    {
      title: "Omni-Fraud System",
      category: "FINANCIAL SECURITY",
      desc: "A Python/Streamlit based detection engine for SIM swap and cyber-identity fraud.",
      icon: <Shield className="w-6 h-6" />,
      tech: ["Python", "Streamlit", "ML"],
    },
    {
      title: "System Watchdog",
      category: "AUTOMATION",
      desc: "Stealth system monitoring agent built in Node.js for remote management and security logging.",
      icon: <Terminal className="w-6 h-6" />,
      tech: ["Node.js", "PKG", "JSON"],
    },
    {
      title: "Vulnerability Lab",
      category: "PENTESTING",
      desc: "Full assessment of Metasploitable 2 targets including Nmap scanning and exploit verification.",
      icon: <Search className="w-6 h-6" />,
      tech: ["Nmap", "Metasploit", "Linux"],
    },
  ];

  return (
    <section className="px-6 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-[#111] border border-[#222] p-8 hover:border-[#d9ff3d]/50 transition-all group"
          >
            <div className="text-[#d9ff3d] mb-6 group-hover:scale-110 transition-transform">
              {p.icon}
            </div>
            <span className="text-[10px] text-lime-500 font-mono tracking-tighter mb-2 block">
              {p.category}
            </span>
            <h3 className="text-xl font-bold text-white mb-4">{p.title}</h3>
            <p className="text-[#737373] text-sm mb-6 leading-relaxed">
              {p.desc}
            </p>
            <div className="flex gap-2">
              {p.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-[9px] bg-white/5 text-white/50 px-2 py-1 rounded"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TechnicalSkills() {
  const skills = [
    { name: "Network Security", level: "90%" },
    { name: "Ethical Hacking", level: "85%" },
    { name: "Node.js Automation", level: "80%" },
    { name: "Digital Forensics", level: "75%" },
  ];

  return (
    <section className="px-6 py-20 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-white text-2xl font-bold mb-10 border-l-4 border-[#d9ff3d] pl-4 uppercase tracking-widest">
          Technical_Proficiency
        </h2>
        <div className="space-y-8">
          {skills.map((skill, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs text-[#737373] mb-2 font-mono uppercase">
                <span>{skill.name}</span>
                <span>{skill.level}</span>
              </div>
              <div className="h-1 bg-[#1a1a1a] w-full overflow-hidden">
                <div
                  className="h-full bg-[#d9ff3d]"
                  style={{ width: skill.level }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
