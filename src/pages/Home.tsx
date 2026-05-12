import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Shield, Globe, Server, Lock } from "lucide-react";
import HeroCanvas from "../components/HeroCanvas";
import Footer from "../components/Footer";

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────
   HOME PAGE — MAIN ASSEMBLY
   ────────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="bg-[#171717]">
      <HeroSection />
      <AboutSection />
      <WorkspaceSection />
      <HobbiesSection />
      <Footer />
    </main>
  );
}
/* ═══════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════ */
function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.3,
        },
      );
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.8 },
      );
      gsap.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1.5 },
      );
      gsap.to(scrollRef.current, {
        y: 10,
        duration: 1.5,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      <HeroCanvas />
      {/* Background Image — Must be in public/library.jpg */}
      <img
        src="/library.jpg"
        alt="KMU Library"
        className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#171717]/60 via-transparent to-[#171717] z-[2]" />

      <div className="relative z-[3] text-center px-6 max-w-5xl mx-auto">
        <div className="flex justify-center mb-6">
          {/* Logo — Must be in public/kmu-logo.png */}
          <img
            src="/kmu-logo.png"
            alt="Kapasa Makasa University Logo"
            className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-2xl"
          />
        </div>
        <h1
          ref={headingRef}
          className="heading-font text-[#f5f5f5] text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-4"
        >
          CHIPASHA
          <br />
          <span className="text-[#d9ff3d]">COSMAS</span>
        </h1>
        <div ref={subRef} className="space-y-4">
          <p className="text-[#737373] text-sm md:text-base tracking-[0.25em] uppercase font-medium">
            3rd Year Cybersecurity Student
          </p>
          <div className="flex items-center justify-center gap-3 text-[#737373]">
            <span className="w-12 h-[1px] bg-[#333]" />
            <span className="text-xs tracking-[0.1em] uppercase">
              Kapasa Makasa University
            </span>
            <span className="w-12 h-[1px] bg-[#333]" />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link to="/portfolio" className="btn-lime text-sm">
              View My Work
            </Link>
            <Link to="/contact" className="btn-outline text-sm">
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2"
      >
        <span className="text-[#555] text-[10px] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-[#555]" />
      </div>
    </section>
  );
}
/* ═══════════════════════════════════════════════
   ABOUT SECTION
   ═══════════════════════════════════════════════ */
function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const chars = headingRef.current.querySelectorAll(".about-char");
        gsap.to(chars, {
          y: 0,
          stagger: 0.03,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top bottom-=10%",
            end: "bottom center+=10%",
            scrub: true,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#171717] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headingRef}
          className="heading-font text-5xl md:text-8xl text-[#f5f5f5] mb-16 overflow-hidden"
        >
          {"ABOUT ME".split("").map((char, i) => (
            <span key={i} className="inline-block about-char translate-y-full">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative">
            <img
              src="/library.jpg"
              alt="KMU Building"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -right-4 bg-[#d9ff3d] text-black px-6 py-4 font-bold uppercase text-xs">
              3rd Year Student
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-white mb-6">
              Cybersecurity & Networks Specialist
            </h3>
            <p className="text-[#737373] mb-6 leading-relaxed">
              I am Chipasha Cosmas, currently in my third year studying
              Cybersecurity and Computer Networks at Kapasa Makasa University. I
              am passionate about protecting digital infrastructure and staying
              ahead of emerging threats.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#1f1f1f] p-5 border border-[#2a2a2a] hover:border-lime-500/30 transition-colors">
                <Shield className="text-[#d9ff3d] mb-2" />
                <h4 className="text-white text-sm font-bold">Cybersecurity</h4>
                <p className="text-[#737373] text-[10px]">
                  Ethical hacking and risk assessment.
                </p>
              </div>
              <div className="bg-[#1f1f1f] p-5 border border-[#2a2a2a] hover:border-lime-500/30 transition-colors">
                <Globe className="text-[#d9ff3d] mb-2" />
                <h4 className="text-white text-sm font-bold">Networks</h4>
                <p className="text-[#737373] text-[10px]">
                  TCP/IP and routing protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   WORKSPACES SECTION
   ═══════════════════════════════════════════════ */
function WorkspaceSection() {
  const workspaces = [
    {
      title: "STUDENT HUB",
      desc: "Academic lab reports and revision notes.",
      icon: "🎓",
    },
    {
      title: "WORKER SUITE",
      desc: "Automation and system monitoring tools.",
      icon: "💼",
    },
    {
      title: "BUSINESS PORTAL",
      desc: "Fraud detection and enterprise audits.",
      icon: "🏢",
    },
  ];
  return (
    <section className="py-20 bg-[#0a0a0a] px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-mono text-white mb-12 border-l-4 border-lime-500 pl-4">
          SYSTEM_DIRECTORIES
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {workspaces.map((ws, i) => (
            <div
              key={i}
              className="bg-[#111] border border-[#222] p-8 rounded-lg hover:border-lime-500/50 transition-all group"
            >
              <div className="text-4xl mb-4">{ws.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-lime-400">
                {ws.title}
              </h3>
              <p className="text-[#888] text-sm leading-relaxed">{ws.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   HOBBIES SECTION
   ═══════════════════════════════════════════════ */
function HobbiesSection() {
  const hobbies = [
    {
      title: "Football",
      desc: "Left Winger / Attacker. Manchester United fan.",
      icon: "⚽",
    },
    {
      title: "Computing",
      desc: "Building security tools in Node.js.",
      icon: "💻",
    },
    {
      title: "Driving",
      desc: "Precision vehicle control on the open road.",
      icon: "🚗",
    },
    {
      title: "Music",
      desc: "Focus frequency for coding sessions.",
      icon: "🎵",
    },
  ];
  return (
    <section className="py-20 bg-black px-6 border-t border-[#111]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-mono text-white mb-12 text-right border-r-4 border-lime-500 pr-4 uppercase">
          Personal_Interests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hobbies.map((hobby, i) => (
            <div
              key={i}
              className="p-6 bg-[#0a0a0a] border border-[#1a1a1a] hover:bg-lime-500 hover:text-black transition-all duration-300 group cursor-default"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
                {hobby.icon}
              </div>
              <h3 className="font-bold uppercase tracking-widest mb-2 text-sm">
                {hobby.title}
              </h3>
              <p className="text-xs text-[#666] group-hover:text-black/80 leading-relaxed">
                {hobby.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
