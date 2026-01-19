"use client";

import { motion } from "framer-motion";
import { 
  FaCode, 
  FaServer, 
  FaLayerGroup, 
  FaTools, 
  FaDatabase, 
  FaAws, 
  FaDocker, 
  FaJava, 
  FaPython, 
  FaReact,
  FaRust,
  FaGithub // Added Import
} from "react-icons/fa";
import { 
  SiCplusplus, 
  SiGo, 
  SiTerraform, 
  SiNextdotjs, 
  SiSpringboot, 
  SiMongodb, 
  SiRedis, 
  SiFlutter,
  SiLinux,
  SiJavascript,
  SiDjango,      
  SiPostgresql,
  SiTypescript // Added Import
} from "react-icons/si";

const Skills = () => {

  const skillCategories = [
    {
      title: "Languages",
      icon: <FaCode />,
      skills: [
        { name: "C++", icon: <SiCplusplus /> },
        { name: "Go (Golang)", icon: <SiGo /> },
        { name: "Python", icon: <FaPython /> },
        { name: "Java", icon: <FaJava /> },
        { name: "Rust", icon: <FaRust /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "TypeScript", icon: <SiTypescript /> }, // Added TypeScript
        { name: "SQL", icon: <FaDatabase /> },
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <FaTools />,
      skills: [
        { name: "AWS", icon: <FaAws /> },
        { name: "Terraform", icon: <SiTerraform /> },
        { name: "Docker", icon: <FaDocker /> },
        { name: "GitHub", icon: <FaGithub /> }, // Added GitHub
        { name: "CI/CD", icon: <FaTools /> }, 
        { name: "Linux", icon: <SiLinux /> },
      ]
    },
    {
      title: "Frameworks & Web",
      icon: <FaLayerGroup />,
      skills: [
        { name: "Next.js", icon: <SiNextdotjs /> },
        { name: "React", icon: <FaReact /> },
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "Django", icon: <SiDjango /> },
        { name: "Flutter", icon: <SiFlutter /> },
        { name: "Robot Framework", icon: <FaTools /> },
      ]
    },
    {
      title: "Backend & Systems",
      icon: <FaServer />,
      skills: [
        { name: "Distributed Systems", icon: <FaServer /> },
        { name: "PostgreSQL", icon: <SiPostgresql /> },
        { name: "Redis", icon: <SiRedis /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "NoSQL", icon: <FaDatabase /> }, // Added NoSQL (Reusing DB icon)
        { name: "Microservices", icon: <FaLayerGroup /> },
        { name: "System Design", icon: <FaCode /> },
      ]
    },
  ];

  return (
    <section id="skills" className="py-20 bg-navy-900 text-slate-300">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Title - CENTERED */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100 whitespace-nowrap">
            <span className="text-neon">06.</span> Skills
          </h2>
          <div className="h-px bg-navy-700 w-16 md:w-32 hidden md:block"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-navy-800 p-6 rounded-xl border border-navy-700 hover:border-neon/50 transition-colors group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-neon text-2xl group-hover:scale-110 transition-transform">
                  {category.icon}
                </span>
                <h3 className="text-xl font-bold text-slate-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3 text-slate-400 group-hover:text-slate-200 transition-colors">
                    <span className="text-neon/80 text-lg">
                      {skill.icon}
                    </span>
                    <span className="font-mono text-sm">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;