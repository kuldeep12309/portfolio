import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { cardVariants } from "../animations/cardVariants";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaReact, FaDatabase } from "react-icons/fa";
import { SiDjango, SiMysql } from "react-icons/si";
import About from "./About";
import Resume from "./Resume";
import Contact from "./Contact";
import Project from "./Project";
import kuldeep from "../assets/kuldeep.jpg";

const skills = [
  { name: "React", icon: <FaReact className="text-sky-500" /> },
  { name: "Django", icon: <SiDjango className="text-green-700" /> },
  { name: "Django Rest", icon: <FaDatabase className="text-emerald-600" /> },
  { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
];

const Home = () => {
  const typedEl = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: [
        "Full-Stack Developer",
        "React + Django Specialist",
        "API Architect",
        "UI/UX Enthusiast",
        "Tech Explorer",
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <div className="scroll-smooth">
      {/* HERO SECTION */}
      <section>
        <div className="flex flex-col md:flex-row items-center justify-center py-16 px-5 md:px-16">
          {/* Left: Text */}
          <motion.div
            className="w-full md:w-1/2 p-5 text-center md:text-left"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1
              className="text-3xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: "asif" }}
            >
              Hi, I'm{" "}
              <span className="bg-linear-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                <span ref={typedEl}></span>
              </span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg">
              I'm a full-stack web developer passionate about building powerful,
              scalable, and elegant web solutions using{" "}
              <span className="font-semibold text-gray-900">React</span> on the
              frontend and{" "}
              <span className="font-semibold text-green-600">Django</span> on
              the backend. I craft seamless user experiences powered by APIs.
            </p>

            <Link
              to="/resume"
              className="inline-block mt-8 px-8 py-3 rounded-full font-semibold text-white
                  bg-linear-to-r from-blue-600 to-emerald-500
                  shadow-lg shadow-blue-500/30
                  hover:shadow-xl hover:shadow-blue-500/50
                  transition-all duration-300"
            >
              View Resume
            </Link>

            {/* Skill badges */}
            <div className="flex flex-wrap gap-3 mt-8 justify-center md:justify-start">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur
                    border border-gray-200 rounded-full text-sm font-medium text-gray-700
                    shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  {skill.icon}
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Photo */}
          <motion.div
            className="w-full md:w-1/2 text-center p-5 flex flex-col items-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.div className="relative p-1.5 rounded-full bg-linear-to-r from-blue-500 via-emerald-400 to-blue-500">
              <img
                src={kuldeep}
                alt="Kuldeep Gupta"
                loading="lazy"
                decoding="async"
                className="w-64 h-64 sm:w-76 sm:h-76 rounded-full object-cover border-4 border-white
                  hover:scale-105 transition-transform duration-300"

              />
            </motion.div>

            <h4 className="mt-6 mb-1 text-green-600 italic text-2xl md:text-3xl font-semibold">
              Kuldeep Gupta
            </h4>

            <p className="text-gray-500">Full-Stack Developer</p>
          </motion.div>
        </div>
      </section>

      <hr className="my-10 border-gray-300" />

      <motion.div>
        <About />
      </motion.div>

      <hr className="my-10 border-gray-300" />

      <motion.div>
        <Project />
      </motion.div>

      <hr className="my-10 border-gray-300" />

      <Resume />

      <hr className="my-10 border-gray-300" />

      <motion.div>
        <Contact />
      </motion.div>

      <hr className="my-10 border-gray-300" />
    </div>
  );
};

export default Home;
