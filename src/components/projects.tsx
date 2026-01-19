"use client";

import React, { useState } from 'react'; // Import useState
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTerminal, FaChevronDown } from "react-icons/fa";
import ProjectSlideshow from './slideshow';

// Define Project Types
type Project = {
  title: string;
  type: "systems" | "web" | "app";
  desc: string;
  tech: string[];
  github: string;
  github1?: string;
  // For Web Projects
  images?: { url: string; alt: string }[]; 
  // For Systems Projects
  stats?: { label: string; value: string }[]; 
};

const Projects = () => {
  
  // STATE: Only show the first 3 projects by default
  const [visible, setVisible] = useState(3);
  const [expanded, setExpanded] = useState(false);

  const projects: Project[] = [
    // --- 1. RAFT (The Star Project) ---
    {
      title: "Raft Consensus Implementation",
      type: "systems",
      github: "https://github.com/IJSK10/Raft_Distributed_Consensus",
      desc: "A thread-safe implementation of the Raft distributed consensus algorithm in C++. Designed to manage replicated logs across a cluster, ensuring fault tolerance and data consistency even during network partitions.",
      tech: ["C++", "RPC", "Multi-threading", "Distributed Systems","Boost.Asio"],
      stats: [
        { label: "Architecture", value: "Leader-Follower" },
        { label: "Features", value: "Log Replication, Election" },
        { label: "Protocol", value: "gRPC / TCP" },
      ]
    },
    // --- 2. PBFT ---
    {
      title: "Practical Byzantine Fault Tolerance",
      type: "systems",
      github: "https://github.com/IJSK10/PBFT", // UPDATE THIS
      desc: "Implemented a PBFT consensus engine in Golang to tolerate malicious nodes in a distributed network. Handles pre-prepare, prepare, and commit phases to ensure network agreement despite up to (n-1)/3 faulty nodes.",
      tech: ["Go (Golang)", "Cryptography", "Consensus Algorithms"],
      stats: [
        { label: "Tolerance", value: "Byzantine Faults" },
        { label: "Phases", value: "3-Phase Commit" },
        { label: "Security", value: "Digital Signatures" },
      ]
    },
    // --- 4. Pinnacle Privacy (Web) ---
    {
      title: "Ensocmedia - Pinnacle Privacy Platform",
      type: "web",
      github: "https://github.com/IJSK10/Ensoc_media",
      desc: "Engineered a Next.js web application and Rust server for the Pinnacle Privacy Platform, enabling secure P2P payments and zero-knowledge authentication.",
      tech: ["Next.js", "Rust", "Web3", "Tailwind", "REST APIs", "PostgreSQL"],
      images: [
        { url: '/ensocmedia/image1a.png', alt: 'Dashboard' },
        { url: '/ensocmedia/image2a.png', alt: 'Wallet' },
      ]
    },
    // --- 4. 2PC over Paxos ---
    {
      title: "2PC over Paxos (Distributed Transactions)",
      type: "systems",
      github: "https://github.com/IJSK10/2PC_PAXOS",
      desc: "A distributed transaction system combining Two-Phase Commit (2PC) for atomicity and Paxos for availability. Ensures that cross-shard transactions are either fully committed or fully aborted, even if coordinators fail.",
      tech: ["Go", "Paxos", "Sharding", "Atomic Commit"],
      stats: [
        { label: "Atomicity", value: "ACID Compliant" },
        { label: "Recovery", value: "Paxos Log" },
      ]
    },
    // --- 4. FastCache (Rebranded) ---
    {
      title: "Sharded Concurrent Cache",
      type: "systems",
      github: "https://github.com/IJSK10/fastkv", // UPDATE THIS
      desc: "A high-performance in-memory cache written in Go. Utilizes aggressive sharding (512 shards) to minimize lock contention and combines it with a custom eviction policy to outperform standard thread-safe maps.",
      tech: ["Go", "Concurrency", "Data Structures"],
      stats: [
        { label: "Mechanism", value: "Sharded Mutex" },
        { label: "Eviction", value: "LRU / LFU" },
        { label: "Performance", value: "High Throughput" },
      ]
    },
     // --- 6. Greenhouse (Web/IoT) ---
    {
      title: "Greenhouse Monitoring System",
      type: "app",
      github: "https://github.com/IJSK10/greenhouseapp",
      github1: "https://github.com/IJSK10/Greenhouse-monitoring-with-app",
      desc: "IoT system with Arduino sensors and a Flutter interface. Achieved 50% more efficient water usage via real-time data analysis on Thingspeak cloud.",
      tech: ["Flutter", "IoT", "Arduino", "C++"],
      images: [
        { url: '/greenhouse/image1.png', alt: 'App UI' },
        { url: '/greenhouse/image2a.png', alt: 'Sensors' },
      ]
    },
  ];

  const handleShowMore = () => {
    if (expanded) {
      setVisible(3);
      setExpanded(false);
      // Optional: Scroll back to top of projects
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setVisible(projects.length);
      setExpanded(true);
    }
  };

  return (
    <section id="projects" className="py-20 bg-navy-900 text-slate-300">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        {/* 1. TITLE - CENTERED */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {/* Left Line */}
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
          
          <h2 className="text-3xl font-bold text-slate-100 whitespace-nowrap">
            <span className="text-neon">04.</span> Projects
          </h2>
          
          {/* Right Line */}
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
        </motion.div>


        {/* 2. PROJECTS LIST (With Slice Logic) */}
        <div className="flex flex-col gap-24">
          {projects.slice(0, visible).map((project, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
            >
              
              {/* TEXT CONTENT */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="md:w-1/2 flex flex-col items-start"
              >
                <span className="text-neon font-mono text-sm mb-2">
                  {project.type === "systems" ? "Systems Engineering" : "Full Stack Web"}
                </span>
                <h3 className="text-2xl font-bold text-slate-100 mb-4 hover:text-neon transition-colors">
                  {project.title}
                </h3>
                
                <div className="p-6 bg-navy-800 rounded-xl shadow-xl border border-navy-700 mb-6 z-10 relative">
                  <p className="text-slate-300 leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-4 font-mono text-sm text-slate-400 mb-6">
                  {project.tech.map(t => <li key={t}>{t}</li>)}
                </ul>

                <div className="flex gap-6">
                  <a href={project.github} target="_blank" className="text-slate-100 hover:text-neon text-2xl">
                    <FaGithub />
                  </a>
                  {project.type === "app" && (
                    <a href={project.github1} target="_blank" className="text-slate-100 hover:text-neon text-2xl">
                      <FaGithub />
                    </a>
                  )}
                </div>
              </motion.div>

              {/* VISUAL CONTENT (Same as before) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="md:w-1/2 w-full"
              >
                {project.type === "web" || project.type === "app" ? (
                  <div className="rounded-xl overflow-hidden shadow-2xl border border-navy-700 group relative">
                     <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                     <ProjectSlideshow images={project.images || []} />
                  </div>
                ) : (
                  <div className="bg-[#0f172a] rounded-xl overflow-hidden shadow-2xl border border-navy-700 font-mono text-sm relative group">
                    <div className="bg-navy-800 px-4 py-2 flex items-center gap-2 border-b border-navy-700">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <div className="ml-2 text-xs text-slate-400">bash — {project.title.split(' ')[0].toLowerCase()}</div>
                    </div>
                    <div className="p-6 text-slate-300 space-y-4 min-h-[250px] flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-neon">
                        <FaTerminal />
                        <span>./start_node --consensus={project.tech[1]}</span>
                      </div>
                      <div className="text-slate-500">
                        [INFO] Initializing distributed cluster...<br/>
                        [SUCCESS] Leader election complete.
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-navy-700/50">
                        {project.stats?.map((stat, i) => (
                           <div key={i}>
                             <div className="text-xs text-slate-500 uppercase">{stat.label}</div>
                             <div className="text-neon font-semibold">{stat.value}</div>
                           </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>

            </div>
          ))}
        </div>

        {/* 3. SHOW MORE BUTTON */}
        <div className="mt-24 flex justify-center">
          <button 
            onClick={handleShowMore}
            className="flex items-center gap-2 px-8 py-3 rounded border border-neon text-neon font-mono hover:bg-neon/10 transition-all"
          >
            {expanded ? "Show Less" : "Show More Projects"}
            <FaChevronDown className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>

      </div>
    </section>
  )
}

export default Projects;