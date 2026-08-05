import React from "react";
import { motion } from "framer-motion";
import { cardVariants } from "../animations/cardVariants";
import {
  FaLinkedin,
  FaGithub,
  FaGlobe,
  FaEnvelope,
  FaPhoneAlt,
  FaDownload,
  FaGraduationCap,
  FaBriefcase,
  FaCertificate,
} from "react-icons/fa";

const skillGroups = [
  { label: "Languages", items: "HTML5, CSS3, JavaScript (ES6+), Python" },
  { label: "Frontend", items: "React.js, Redux Toolkit, Tailwind CSS" },
  { label: "Backend", items: "Django, Django REST Framework" },
  { label: "Database", items: "MySQL, SQLite" },
  { label: "Tools", items: "Git, GitHub, Postman, Vercel" },
  { label: "React Hooks", items: "useState, useEffect, Context API" },
  { label: "Soft Skills", items: "Communication, Teamwork, Problem Solving" },
];

const projects = [
  {
    title: "E-Commerce Website (React + Redux Toolkit)",
    desc: "Developed an e-commerce app using React, Redux Toolkit and REST API. Deployed on Vercel.",
  },
  {
    title: "Portfolio Website (React + Animations)",
    desc: "Built a modern personal portfolio with smooth UI and animations using React.",
  },
  {
    title: "E-Commerce (React + Django REST + MySQL)",
    desc: "Full-stack project with product APIs, cart system, and MySQL backend.",
  },
  {
    title: "REST API Project (DRF + MySQL)",
    desc: "Built CRUD APIs using Django REST Framework and MySQL database.",
  },
];

const SectionTitle = ({ icon, children }) => (
  <div
    className="flex items-center gap-2 mb-4"
    varients={cardVariants}
    viewport={{ once: false, amount: 0.25 }}
  >
    <span className="w-8 h-8 flex items-center justify-center rounded-lg  from-indigo-600 to-violet-600 text-white text-sm">
      {icon}
    </span>
    <h3 className="font-semibold text-slate-800 tracking-wide">{children}</h3>
  </div>
);

const Resume = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div
        className="max-w-4xl mx-auto px-4"
        varients={cardVariants}
        viewport={{ once: false, amount: 0.25 }}
      >
        <motion.h1
          className="text-4xl font-bold text-center text-slate-800"
          varients={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
        >
          Resume
        </motion.h1>
        <p className="text-center text-slate-500 mt-3 mb-12 max-w-xl mx-auto">
          A quick summary of my experience, skills, and projects
        </p>

        <motion.div
          className="bg-white/85 backdrop-blur-md border border-white/60 shadow-xl shadow-indigo-100
            rounded-2xl overflow-hidden"
        >
          {/* Header band */}
          <div
            className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8
            flex flex-col md:flex-row md:items-center md:justify-between gap-4 "
          >
            <div>
              <h2 className="text-2xl font-bold">Kuldeep Gupta</h2>
              <p className="text-slate-300 text-sm mt-1">
                Frontend Developer (React.js)
              </p>

              <div className="flex flex-wrap gap-4 mt-4 text-sm">
                <a
                  href="https://www.linkedin.com/in/kuldeep-gupta-a0b299327/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors duration-300"
                >
                  <FaLinkedin /> LinkedIn
                </a>
                <a
                  href="https://github.com/kuldeep12309"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors duration-300"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href="https://kuldeepgupta-portfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors duration-300"
                >
                  <FaGlobe /> Portfolio
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm text-slate-200 md:items-end">
              <span className="flex items-center gap-2">
                <FaEnvelope className="text-amber-400" />{" "}
                kuldeepgupta8800@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <FaPhoneAlt className="text-amber-400" /> +91 8418835697
              </span>
              {/* Point this href at your resume file in /public, e.g. /Kuldeep_Gupta_Resume.pdf */}
              <a
                href="/Kuldeep_Gupta_Resume.pdf"
                download
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-900
                  bg-amber-400 px-4 py-2 rounded-lg hover:bg-amber-300 hover:scale-[1.03]
                  transition-all duration-300 shadow-sm"
              >
                <FaDownload size={12} /> Download Resume
              </a>
            </div>
          </div>
          <div className="p-8 space-y-10">
            {/* EDUCATION */}
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={cardVariants}
            >
              <SectionTitle icon={<FaGraduationCap />}>Education</SectionTitle>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pl-10">
                <p className="font-medium text-slate-800">
                  Bachelor of Commerce (B.Com)
                </p>
                <p className="text-sm text-slate-500">Final Year</p>
              </div>
            </motion.div>
            {/* SKILLS */}
            <motion.div
              custom={1}
              initial="hidden"
              whileInView="visible"
                viewport={{ once: false, amount: 0.25 }}
              variants={cardVariants}
            >
              <SectionTitle icon={<FaCertificate />}>
                Skills Summary
              </SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pl-10" >
                {skillGroups.map((g) => (
                  <p key={g.label} className="text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      {g.label}:
                    </span>{" "}
                    {g.items}
                  </p>
                ))}
              </div>
            </motion.div>
            {/* EXPERIENCE */}
            <motion.div
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={cardVariants}
            >
              <SectionTitle icon={<FaBriefcase />}>
                Work Experience
              </SectionTitle>
              <div className="pl-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <h4 className="font-semibold text-slate-800">
                    Full Stack Developer (Trainee) — Universal CodeBox
                  </h4>
                  <p className="text-sm text-slate-500">April 2024 – Present</p>
                </div>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-slate-700">
                  <li>
                    Developed full-stack web applications using React.js and
                    Django REST.
                  </li>
                  <li>
                    Created and integrated REST APIs for frontend–backend
                    communication.
                  </li>
                  <li>
                    Developed dynamic UI using React Hooks and Tailwind CSS.
                  </li>
                  <li>Managed backend logic with Django ORM and MySQL.</li>
                  <li>
                    Used Git & GitHub for source control and Vercel for
                    deployment.
                  </li>
                  <li>Tested APIs using Postman for smooth integration.</li>
                </ul>
              </div>
            </motion.div>
            {/* PROJECTS */}
            <motion.div
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={cardVariants}
            >
              <SectionTitle icon={<FaCertificate />}>Projects</SectionTitle>
              <div className="pl-10 space-y-3">
                {projects.map((p, i) => (
                  <div key={i}>
                    <h4 className="font-medium text-slate-800 text-sm">
                      {p.title}
                    </h4>
                    <p className="text-sm text-slate-600">{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* CERTIFICATES */}
            <motion.div
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={cardVariants}
            >
              <SectionTitle icon={<FaCertificate />}>Certificates</SectionTitle>
              <ul className="list-disc list-inside pl-10 space-y-1 text-sm text-slate-700">
                <li>Full Stack Developer Internship – Universal CodeBox</li>
                <li>Django REST API</li>
                <li>React + Redux Toolkit Training</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
