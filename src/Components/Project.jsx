import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cardVariants } from "../animations/cardVariants";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaReact,
  FaPython,
} from "react-icons/fa";
import {
  SiDjango,
  SiRedux,
  SiMysql,
  SiSqlite,
  SiTailwindcss,
} from "react-icons/si";

const techIcons = {
  React: <FaReact className="text-sky-500" />,
  "React Bits": <FaCode className="text-sky-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-teal-500" />,
  Axios: <FaCode className="text-purple-500" />,
  "Redux Toolkit": <SiRedux className="text-purple-600" />,
  "REST API": <FaCode className="text-amber-500" />,
  Vercel: <FaCode className="text-gray-800" />,
  Django: <SiDjango className="text-green-700" />,
  DRF: <FaPython className="text-green-600" />,
  SQLite: <SiSqlite className="text-blue-400" />,
  MySQL: <SiMysql className="text-blue-700" />,
};

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A personal portfolio website built using React and React Bits for smooth animations and modern UI effects. Showcases my projects, skills, and contact information in a clean and responsive layout.",
    tech: ["React", "React Bits", "Tailwind CSS"],
    live: "https://portfolio-rho-rosy-kyenn36oir.vercel.app/",
    github: "https://github.com/kuldeep12309/Portfolio",
    image: "",
    featured: true,
    category: "Frontend",
  },
  {
    id: 2,
    title: "E-Commerce Website (React)",
    description:
      "A modern e-commerce platform built with React, Axios, and Redux Toolkit. It connects with a REST API for products. Deployed live on Vercel.",
    tech: ["React", "Axios", "Redux Toolkit", "REST API", "Vercel"],
    live: "https://eccomerce-website-red.vercel.app/",
    github: "https://github.com/kuldeep12309/Eccomerce-React",
    image: "",
    category: "Frontend",
  },
  {
    id: 3,
    title: "REST API with Django + SQLite",
    description:
      "A RESTful API built using Django REST Framework and SQLite, with live hosting.",
    tech: ["Django", "DRF", "SQLite"],
    github: "https://github.com/kuldeep12309/RestApi-sqllite3",
    image: "",
    category: "Backend",
  },
  {
    id: 4,
    title: "E-Commerce (React + DRF + MySQL)",
    description:
      "A fullstack e-commerce app using React frontend, Django REST Framework backend, and MySQL database.",
    tech: ["React", "DRF", "MySQL"],
    github: "https://github.com/kuldeep12309/Fullstack---DRF-REACT-MYSQL",
    image: "",
    category: "Fullstack",
  },
];

const filters = ["All", "Frontend", "Backend", "Fullstack"];

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h1
          className="text-4xl font-bold text-center text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h1>
        <p className="text-center text-gray-500 mt-3 mb-10 max-w-xl mx-auto">
          A few things I've built end-to-end — from UI to API to database
        </p>

        {/* Project grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                custom={idx}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col rounded-2xl overflow-hidden
                  bg-white/80 backdrop-blur-md border border-white/60
                  shadow-md hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Gradient hover ring */}
                <div />

                {/* Project number */}
                <span
                  className="absolute top-3 left-3 z-10 text-xs font-bold text-white/90
                  bg-black/30 backdrop-blur px-2.5 py-1 rounded-full"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                {/* Image with hover overlay */}
                <div className="relative h-44 w-full overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center
                      bg-linear-to-r from-blue-500 to-emerald-400
                      group-hover:scale-110 transition-transform duration-500"
                    >
                      <FaCode className="text-white/90 text-5xl" />
                    </div>
                  )}

                  {/* Dark overlay with quick actions, appears on hover */}
                  <div
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100
                    flex items-center justify-center gap-4 transition-opacity duration-300"
                  >
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Live"
                        className="w-11 h-11 flex items-center justify-center rounded-full bg-white text-gray-800
                          hover:bg-emerald-500 hover:text-white duration-300
                          translate-y-3 group-hover:translate-y-0 transition-transform"
                      >
                        <FaExternalLinkAlt size={16} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Code"
                        className="w-11 h-11 flex items-center justify-center rounded-full bg-white text-gray-800
                        "
                      >
                        <FaGithub size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="text-shadow-sm font-semibold uppercase tracking-wide text-emerald-600
                      bg-emerald-50 px-2 py-0.5 rounded"
                    >
                      {project.category}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    {project.title}
                  </h2>
                  <p className="text-gray-600 text-sm  mb-4 ">
                    {project.description}
                  </p>

                  {/* Tech stack with icons */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium
                          px-2.5 py-1 rounded-full border border-blue-100"
                      >
                        {techIcons[t] && (
                          <span className="text-sm">{techIcons[t]}</span>
                        )}
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Bottom action buttons */}
                  <div className="flex gap-3 mt-auto">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center flex items-center justify-center gap-2 text-sm font-semibold text-whitebg-blue-900 rounded"
                      >
                        <FaExternalLinkAlt size={12} />
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${project.live ? "flex-1" : "w-full"} text-center flex items-center justify-center gap-2 text-sm font-semibold text-white
                          bg-gray-800 px-4 py-2.5 rounded-lg
                          `}
                      >
                        <FaGithub size={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default Project;
