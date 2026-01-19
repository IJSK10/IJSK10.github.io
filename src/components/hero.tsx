"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    // Background is now Deep Navy, Text is bright Slate
    <section id="home" className="h-screen flex flex-col justify-center items-center text-center p-6 bg-navy-900 text-slate-100">
      
      {/* 1. Name & Wave */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-4"
      >
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
          Hi, I am <span className="text-neon">Saravana Kumar</span>
        </h1>
        {/* Waving Animation */}
        <motion.span 
          animate={{ rotate: [0, 20, -10, 20, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
          className="text-4xl md:text-7xl origin-bottom-right cursor-default"
        >
          👋
        </motion.span>
      </motion.div>

      {/* 2. Typing Effect */}
      <div className="text-2xl md:text-4xl font-semibold text-slate-300 h-20 mt-4">
        <span>I am a </span>
        <span className="text-neon">
          <Typewriter
            words={[
              "Software Developer", 
              "Systems Engineer", 
              "Full Stack Developer", 
              "Gamer"
            ]}
            loop={true}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </span>
      </div>

      {/* 3. Welcome Text */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-lg md:text-xl text-slate-300 mt-8 max-w-2xl"
      >
        Welcome to my portfolio. I build scalable distributed systems and high-performance web applications.
      </motion.p>
      
      {/* 4. Optional: Scroll Down Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 text-neon text-3xl"
      >
        ↓
      </motion.a>
    </section>
  );
};

export default Hero;