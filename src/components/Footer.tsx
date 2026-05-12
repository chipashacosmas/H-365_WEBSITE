import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const badgeRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!badgeRef.current || !containerRef.current) return

    const paths = badgeRef.current.querySelectorAll('.badge-path')
    
    const ctx = gsap.context(() => {
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 3,
        ease: 'power2.inOut',
        stagger: 0.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <footer className="bg-[#0a0a0a] pt-20 pb-10 px-[5vw]">
      {/* Badge Section */}
      <div ref={containerRef} className="flex flex-col items-center mb-20">
        <div className="relative w-48 h-48 mb-8">
          <svg
            ref={badgeRef}
            viewBox="0 0 100 100"
            className="w-full h-full"
          >
            {/* Outer circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              className="badge-path"
              style={{ strokeDasharray: 283, strokeDashoffset: 283 }}
            />
            {/* Inner circle */}
            <circle
              cx="50"
              cy="50"
              r="35"
              className="badge-path"
              style={{ strokeDasharray: 220, strokeDashoffset: 220 }}
            />
            {/* Cross lines */}
            <line
              x1="50"
              y1="15"
              x2="50"
              y2="85"
              className="badge-path"
              style={{ strokeDasharray: 70, strokeDashoffset: 70 }}
            />
            <line
              x1="15"
              y1="50"
              x2="85"
              y2="50"
              className="badge-path"
              style={{ strokeDasharray: 70, strokeDashoffset: 70 }}
            />
            {/* Diamond */}
            <polygon
              points="50,22 78,50 50,78 22,50"
              className="badge-path"
              style={{ strokeDasharray: 160, strokeDashoffset: 160 }}
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <ShieldIcon />
          </div>
        </div>
        <h3 className="heading-font text-3xl md:text-5xl text-[#f5f5f5] text-center mb-2">
          CHIPASHA COSMAS
        </h3>
        <p className="text-[#737373] text-sm tracking-[0.2em] uppercase">
          Cybersecurity &middot; Computer Networks
        </p>
      </div>

      {/* Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 border-t border-[#333] pt-10">
        {/* Quick Links */}
        <div>
          <h4 className="text-[#d9ff3d] text-xs font-bold tracking-[0.15em] uppercase mb-4">
            Navigation
          </h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="nav-link text-sm">Home</Link>
            <Link to="/portfolio" className="nav-link text-sm">Portfolio</Link>
            <Link to="/contact" className="nav-link text-sm">Contact</Link>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-[#d9ff3d] text-xs font-bold tracking-[0.15em] uppercase mb-4">
            Get In Touch
          </h4>
          <div className="flex flex-col gap-2">
            <a
              href="mailto:chipasha.cosmas@student.kmu.ac.zm"
              className="nav-link text-sm flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              chipasha.cosmas@student.kmu.ac.zm
            </a>
            <span className="text-[#737373] text-sm">
              Kapasa Makasa University
            </span>
            <span className="text-[#737373] text-sm">
              Chinsali, Zambia
            </span>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-[#d9ff3d] text-xs font-bold tracking-[0.15em] uppercase mb-4">
            Socials
          </h4>
          <div className="flex gap-4">
            <a
              href="https://github.com/chipashacosmas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#737373] hover:text-[#d9ff3d] transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/chipashacosmas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#737373] hover:text-[#d9ff3d] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/chipashacosmas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#737373] hover:text-[#d9ff3d] transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-[#333] pt-6">
        <p className="text-[#555] text-xs">
          &copy; {new Date().getFullYear()} Chipasha Cosmas. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-[#555] text-xs">
          <span>Built with</span>
          <span className="text-[#d9ff3d]">&hearts;</span>
          <span>by Chipasha Cosmas</span>
        </div>
      </div>
    </footer>
  )
}

function ShieldIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#d9ff3d"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
