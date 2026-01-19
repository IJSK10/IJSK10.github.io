"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaGraduationCap, FaCode, FaCloud, FaGamepad } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi"; 

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section 
      id="about" 
      className="py-20 bg-navy-900 text-slate-300"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full flex items-center justify-center gap-4 mb-16"
        >
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
          <h2 className="text-3xl font-bold text-slate-100 whitespace-nowrap">
            <span className="text-neon">01.</span> Introduction
          </h2>
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 lg:col-span-4 flex flex-col items-center gap-8"
          >
            <div className="relative group w-64 h-64">
              <div className="absolute -inset-1 bg-neon/30 rounded-full blur-xl opacity-100 animate-pulse"></div>
              <div className="relative w-64 h-64 rounded-full overflow-hidden border-2 border-neon bg-navy-800 z-10 shadow-[0_0_40px_-10px_rgba(100,255,218,0.5)]">
                <Image 
                  src="/profile_photo.png" 
                  alt="Saravana Kumar" 
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="flex flex-col w-full max-w-[260px] gap-4">
              <a 
                href="/Saravana_Kumar.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-6 bg-transparent border border-neon text-neon rounded-xl font-medium hover:bg-neon/10 hover:shadow-[0_0_20px_-5px_rgba(100,255,218,0.3)] transition-all group"
              >
                <HiDocumentText className="text-xl group-hover:-translate-y-1 transition-transform" />
                <span>Resume</span>
              </a>

              <div className="flex gap-4">
                <a 
                  href="https://github.com/IJSK10" 
                  target="_blank" 
                  className="flex-1 flex items-center justify-center py-3 bg-navy-800 text-slate-100 rounded-xl hover:bg-navy-700 hover:text-neon transition-colors"
                >
                  <FaGithub className="text-2xl" />
                </a>
                <a 
                  href="https://linkedin.com/in/IJSK10" 
                  target="_blank" 
                  className="flex-1 flex items-center justify-center py-3 bg-navy-800 text-slate-100 rounded-xl hover:bg-navy-700 hover:text-neon transition-colors"
                >
                  <FaLinkedin className="text-2xl" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-7 lg:col-span-7 lg:col-start-6 flex flex-col justify-center pt-4"
          >
            <ul className="space-y-6 text-lg leading-relaxed">
              <motion.li variants={itemVariants} className="flex gap-4 items-start">
                <FaGraduationCap className="text-neon text-2xl mt-1 shrink-0" />
                 <div>
                   Hello! I am <span className="text-neon font-semibold">Saravana Kumar</span>, currently pursuing my Master&apos;s in Computer Science at <span className="text-slate-100">Stony Brook University</span>.
                 </div>
              </motion.li>

              <motion.li variants={itemVariants} className="flex gap-4 items-start">
                 <FaCode className="text-neon text-2xl mt-1 shrink-0" />
                 <div>
                   I enjoy diving deep into the layers of software engineering, from architecting scalable backends to optimizing low-level systems. <span className="text-slate-400">My passion for solving complex algorithmic problems began during my B.Tech studies.</span>
                 </div>
              </motion.li>

              <motion.li variants={itemVariants} className="flex gap-4 items-start">
                 <FaCloud className="text-neon text-2xl mt-1 shrink-0" />
                 <div>
                   Currently, I am focusing on building scalable <span className="text-slate-100">Distributed Systems</span> and secure <span className="text-slate-100">Cloud Infrastructure</span>.
                 </div>
              </motion.li>

              <motion.li variants={itemVariants} className="flex gap-4 items-start">
                 <FaGamepad className="text-neon text-2xl mt-1 shrink-0" />
                 <div>
                   When I&apos;m not coding, you can usually find me learning new things, exploring new game worlds, or tinkering with the latest DevOps tools.
                 </div>
              </motion.li>
            </ul>

            <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-navy-700">
              <h3 className="text-slate-100 font-semibold mb-4 text-sm tracking-wider uppercase">Current Technologies</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 font-mono text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <span className="text-neon">▹</span> C++ / Go (Golang)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-neon">▹</span> Distributed Systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-neon">▹</span> Next.js / React
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-neon">▹</span> AWS / Terraform
                </li>
              </ul>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;