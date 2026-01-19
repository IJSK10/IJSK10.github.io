"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaUniversity, FaLaptopCode, FaAward } from "react-icons/fa";

const Education = () => {
  return (
    <section id="education" className="py-20 bg-navy-900 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-20"
        >
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
          <h2 className="text-3xl font-bold text-slate-100">
            <span className="text-neon">02.</span> Education
          </h2>
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
        </motion.div>


        {/* TIMELINE CONTAINER */}
        <div className="relative">
          
          {/* THE CENTRAL VERTICAL LINE (The Trunk) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-navy-700/50 rounded-full hidden md:block"></div>


          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between w-full mb-16 md:mb-24"
          >
            
            {/* 1. LEFT SIDE: CONTENT CARD */}
            <div className="w-full md:w-[45%] order-2 md:order-1 relative">
              
              {/* Connector Line (Desktop Only) */}
              <div className="absolute top-10 -right-12 w-12 h-0.5 bg-neon/30 hidden md:block"></div>
              
              <div className="bg-navy-800 p-6 rounded-xl border border-navy-700 hover:border-neon/50 transition-colors shadow-lg relative group">
                <div className="absolute -inset-0.5 bg-neon/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative bg-navy-800 rounded-xl p-1">
                  
                  <h3 className="text-2xl font-bold text-slate-100 mb-1">Master of Science</h3>
                  <h4 className="text-xl text-neon mb-4 font-mono">Computer Science</h4>
                  
                  <div className="mb-4 text-slate-400 text-sm italic">
                    Stony Brook University (SBU)
                  </div>

                  {/* Coursework Tags */}
                  <div>
                    <h5 className="text-slate-100 font-semibold mb-2 flex items-center gap-2">
                      <FaLaptopCode className="text-neon"/> Notable Coursework
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Operating Systems", "Distributed Systems", "Database Systems", 
                        "HCI", "Visualization", "Data Science Fundamentals"
                      ].map((course) => (
                        <span key={course} className="text-xs font-mono px-2 py-1 rounded bg-navy-700 text-neon border border-navy-600">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>


            {/* 2. CENTER: LOGO (The Junction) */}
            <div className="w-full md:w-[10%] order-1 md:order-2 flex justify-center mb-6 md:mb-0 relative z-10">
              <div className="w-20 h-20 rounded-full border-4 border-navy-900 bg-navy-800 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(100,255,218,0.5)] relative overflow-hidden">
                {/* Fallback Icon if image missing, or put <Image> here */}
                  <Image src="/sbu_logo.png" alt="SBU" fill className="object-cover" /> 
                 {/* <FaUniversity className="text-3xl text-slate-100" /> */}
              </div>
            </div>


            {/* 3. RIGHT SIDE: DATE LABEL (Balancing the tree) */}
            <div className="w-full md:w-[45%] order-3 flex md:justify-start justify-center">
              <div className="py-2 px-6 rounded-full border border-neon/30 bg-navy-800 text-neon font-mono text-xl shadow-[0_0_15px_-3px_rgba(100,255,218,0.2)]">
                2024 - 2026
              </div>
            </div>

          </motion.div>



          <motion.div 
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="flex flex-col md:flex-row items-center justify-between w-full"
          >
            
            {/* 1. LEFT SIDE: DATE LABEL (Swapped position) */}
            <div className="w-full md:w-[45%] order-3 md:order-1 flex md:justify-end justify-center mt-6 md:mt-0">
               <div className="py-2 px-6 rounded-full border border-neon/30 bg-navy-800 text-neon font-mono text-xl shadow-[0_0_15px_-3px_rgba(100,255,218,0.2)]">
                2020 - 2024
              </div>
            </div>


            {/* 2. CENTER: LOGO */}
            <div className="w-full md:w-[10%] order-1 md:order-2 flex justify-center mb-6 md:mb-0 relative z-10">
              <div className="w-20 h-20 rounded-full border-4 border-navy-900 bg-navy-800 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(100,255,218,0.5)] relative overflow-hidden">
                <Image src="/vit_logo.png" alt="VIT" fill className="object-cover" />
                {/* <FaUniversity className="text-3xl text-slate-100" /> */}
              </div>
            </div>


            {/* 3. RIGHT SIDE: CONTENT CARD */}
            <div className="w-full md:w-[45%] order-2 md:order-3 relative">
               
               {/* Connector Line (Desktop Only) */}
               <div className="absolute top-10 -left-12 w-12 h-0.5 bg-neon/30 hidden md:block"></div>

               <div className="bg-navy-800 p-6 rounded-xl border border-navy-700 hover:border-neon/50 transition-colors shadow-lg relative group">
                <div className="absolute -inset-0.5 bg-neon/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative bg-navy-800 rounded-xl p-1">
                  
                  <h3 className="text-xl font-bold text-slate-100 mb-1">B.Tech in Computer Science</h3>
                  <h4 className="text-lg text-neon mb-4 font-mono">Specialization in IoT</h4>

                  <div className="mb-4 text-slate-400 text-sm italic flex justify-between items-center">
                    <span>VIT University (Vellore)</span>
                    <span className="flex items-center gap-1 text-neon/80 text-xs border border-neon/30 px-2 py-0.5 rounded-full">
                       <FaAward /> Top 6th (Merit Scholar)
                    </span>
                  </div>

                  {/* Coursework Tags */}
                  <div>
                    <h5 className="text-slate-100 font-semibold mb-2 flex items-center gap-2">
                      <FaLaptopCode className="text-neon"/> Important Coursework
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Data Structures & Algorithms", "Network & Communication", 
                        "Cloud Computing Principles", "Java Programming"
                      ].map((course) => (
                        <span key={course} className="text-xs font-mono px-2 py-1 rounded bg-navy-700 text-neon border border-navy-600">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Education;