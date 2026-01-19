"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
// 1. Import the font
import { Dancing_Script } from "next/font/google";

// 2. Configure the font
const dancingScript = Dancing_Script({ 
  subsets: ["latin"], 
  weight: ["700"] 
});

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // 3. Handle Scroll Effect
  // This detects if the user has scrolled down to add the 'glass' effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Publications", href: "#publications" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/80 backdrop-blur-md shadow-lg py-4" // Blurred background when scrolled
          : "bg-transparent py-6" // Transparent background at the top
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        
        {/* --- LEFT SIDE: Name with Curly Font --- */}
        <div className="flex items-center">
          <Link 
            href="#home" 
            className={`${dancingScript.className} text-3xl md:text-4xl text-slate-100 hover:text-neon transition-colors cursor-pointer`}
          >
            Saravana Kumar I J
          </Link>
        </div>

        {/* --- RIGHT SIDE: Navigation Links (Desktop) --- */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-mono text-slate-300 hover:text-neon transition-colors"
            >
              <span className="text-neon mr-1">.</span>{link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;