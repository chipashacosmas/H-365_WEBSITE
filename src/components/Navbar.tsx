import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      className="flex justify-between items-center p-4 bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-lime-500/30"
      aria-label="Main Navigation"
    >
      <div className="flex items-center gap-3">
        {/* REAL LOGO REPLACEMENT */}
        <img
          src="/kmu-logo.png"
          alt="Official Kapasa Makasa University Crest"
          className="h-14 w-auto object-contain"
        />
        <div className="flex flex-col">
          <span className="text-lime-500 font-mono font-bold tracking-tighter leading-none">
            DARKSTART
          </span>
          <span className="text-[10px] text-white/50 font-mono">[H-365]</span>
        </div>
      </div>

      <div className="flex gap-6 text-sm font-medium">
        <Link
          to="/"
          className="text-white hover:text-lime-400 transition-colors"
          aria-label="Go to Home page"
        >
          HOME
        </Link>
        <Link
          to="/portfolio"
          className="text-white hover:text-lime-400 transition-colors"
          aria-label="Go to Workspaces page"
        >
          WORKSPACES
        </Link>
        <Link
          to="/contact"
          className="text-white hover:text-lime-400 transition-colors"
          aria-label="Go to Contact page"
        >
          ACCESS
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
