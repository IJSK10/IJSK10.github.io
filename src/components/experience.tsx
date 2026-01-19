"use client";

import { motion } from "framer-motion";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Software Developer Intern",
      company: "Virtualan Software, LLC",
      location: "Remote, Illinois",
      date: "July 2025 – August 2025",
      description: [
        "Implemented a high-availability Redis cluster with Sentinel and auto-scaling groups, integrated with Route 53 private DNS.",
        "Upgraded MongoDB to a replica set architecture, ensuring 99.99% uptime and recovery within 5 minutes.",
        "Built an automated CI/CD pipeline with Terraform and AWS CodePipeline, cutting release time by 60%.",
        "Implemented centralized logging by streaming Docker container logs to CloudWatch and archiving to S3 via Kinesis."
      ],
      skills: ["Terraform", "AWS", "Docker", "Redis", "MongoDB", "DevOps"]
    },
    {
      id: 2,
      role: "Automation Testing Intern",
      company: "Kone Elevators India Pvt Ltd.",
      location: "Chennai, India",
      date: "June 2022",
      description: [
        "Automated test scenarios for critical conditions using Robot Framework and Selenium, improving test coverage by 10%.",
        "Utilized lift simulation software to monitor test status and validate functionality, reducing manual testing time by 15%."
      ],
      skills: ["Python", "Robot Framework", "Selenium", "Automation"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-navy-900 text-slate-300">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">

        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // ADDED: 'justify-center'
          className="flex items-center justify-center gap-4 mb-16"
        >
          {/* Left Line */}
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
          
          <h2 className="text-3xl font-bold text-slate-100 whitespace-nowrap">
            <span className="text-neon">03.</span> Experience
          </h2>
          
          {/* Right Line - UPDATED: Made it match the left line (w-16 md:w-32) so it stays perfectly in the middle */}
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
        </motion.div>

        {/* Experience Cards Stack */}
        <div className="flex flex-col gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative z-10 bg-navy-800 p-8 rounded-xl border border-navy-700 hover:border-neon/50 transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_-10px_rgba(100,255,218,0.1)]">
                
                {/* Header: Role & Company */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-navy-700 pb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-neon transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-lg font-mono text-neon mt-1">
                      @ {exp.company}
                    </div>
                  </div>
                  
                  {/* Meta Info (Date & Location) */}
                  <div className="flex flex-col gap-2 text-sm font-mono text-slate-400 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <FaCalendarAlt className="text-neon" />
                      {exp.date}
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <FaMapMarkerAlt className="text-neon" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                {/* Body: Bullet Points */}
                <ul className="space-y-3 mb-8">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-neon mt-1.5 shrink-0">▹</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Footer: Tech Stack Pills */}
                <div className="flex flex-wrap gap-3">
                  {exp.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-4 py-1.5 text-xs font-mono rounded-full bg-navy-900 text-neon border border-navy-700 hover:border-neon transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;