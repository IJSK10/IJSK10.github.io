"use client";

import { motion } from "framer-motion";
import { FaBook, FaExternalLinkAlt, FaQuoteRight } from "react-icons/fa";

const Publications = () => {
  return (
    <section id="publications" className="py-10 bg-navy-900 text-slate-300">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="flex items-center justify-center gap-4 mb-12">
          {/* Left Line */}
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100 whitespace-nowrap">
            <span className="text-neon">05.</span> Publications
          </h2>
          
          {/* Right Line */}
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
        </div>

        {/* Publication Card (Remains unchanged) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy-800 p-6 rounded-lg border border-navy-700 hover:border-neon/30 transition-all group flex flex-col md:flex-row gap-6 items-start md:items-center relative overflow-hidden"
        >
          
          {/* Decorative Icon Background */}
          <div className="absolute -right-4 -top-4 text-9xl text-navy-900 opacity-50 z-0 rotate-12 group-hover:text-navy-700 transition-colors pointer-events-none">
            <FaQuoteRight />
          </div>

          {/* Icon */}
          <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-navy-700 text-neon shrink-0 z-10 border border-navy-600">
            <FaBook className="text-xl" />
          </div>

          <div className="flex-grow z-10">
            <h3 className="text-lg md:text-xl font-bold text-slate-100 group-hover:text-neon transition-colors leading-tight">
              Analyzing classification and feature selection strategies for diabetes prediction across diverse diabetes datasets
            </h3>
            
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 mb-3 text-sm font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <span className="text-neon">▹</span> Frontiers in Artificial Intelligence
              </span>
              <span className="flex items-center gap-1">
                <span className="text-neon">▹</span> August 2024
              </span>
              <span className="flex items-center gap-1 text-slate-500">
                <span className="text-neon">▹</span> 2nd Author
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
              Co-authored a comparative study evaluating the performance of machine learning models (Random Forest, XGBoost) and feature selection techniques (Wrapper vs. Filter-based) on medical datasets. Implemented Explainable AI frameworks (SHAP, LIME) to enhance model interpretability and validate clinical risk factors.
            </p>
          </div>

          {/* Link Button */}
          <a 
            href="https://doi.org/10.3389/frai.2024.1421751" 
            target="_blank" 
            rel="noopener noreferrer"
            className="shrink-0 z-10 px-5 py-2.5 border border-neon text-neon text-sm font-medium rounded hover:bg-neon/10 transition-colors flex items-center gap-2"
          >
            Read Paper <FaExternalLinkAlt className="text-xs"/>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Publications;