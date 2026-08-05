import React from "react";
import { motion } from "framer-motion";
import { cardVariants } from "../animations/cardVariants";

import {
  FaCode,
  FaServer,
  FaLayerGroup,
  FaTools,
  FaGitAlt,
  FaCloudUploadAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiBootstrap,
  SiDjango,
  SiSqlite,
  SiMysql,
  SiRedux,
  SiReactrouter,
  SiAxios,
  SiPostman,
  SiVercel,
  SiRender,
  SiNetlify,
} from "react-icons/si";

const skillIcons = {
  HTML5: <FaHtml5 className="text-orange-500" />,
  CSS3: <FaCss3Alt className="text-blue-500" />,
  "JavaScript (ES6+)": <FaJs className="text-yellow-500" />,
  "React.js": <FaReact className="text-sky-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-cyan-500" />,
  Bootstrap: <SiBootstrap className="text-purple-600" />,
  Python: <FaPython className="text-blue-600" />,
  Django: <SiDjango className="text-green-700" />,
  "Django REST Framework": <FaServer className="text-green-600" />,
  SQLite: <SiSqlite className="text-blue-500" />,
  MySQL: <SiMysql className="text-blue-700" />,
  "Redux Toolkit": <SiRedux className="text-purple-500" />,
  "React Router": <SiReactrouter className="text-red-500" />,
  useState: <FaCode className="text-sky-500" />,
  useEffect: <FaCode className="text-sky-500" />,
  Axios: <SiAxios className="text-purple-500" />,
  Postman: <SiPostman className="text-orange-500" />,
  "RESTful API Development": <FaDatabase className="text-yellow-500" />,
  "Fetch API": <FaCode className="text-yellow-500" />,
  Git: <FaGitAlt className="text-red-500" />,
  GitHub: <FaGithub className="text-black" />,
  Vercel: <SiVercel />,
  Render: <SiRender className="text-cyan-600" />,
  Netlify: <SiNetlify className="text-teal-500" />,
};

const skillCategories = [
  {
    category: "Frontend",
    icon: <FaCode />,
    gradient: "from-blue-500 to-cyan-400",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    icon: <FaServer />,
    gradient: "from-green-500 to-emerald-400",
    skills: ["Python", "Django", "Django REST Framework", "SQLite", "MySQL"],
  },
  {
    category: "State & Routing",
    icon: <FaLayerGroup />,
    gradient: "from-purple-500 to-fuchsia-400",
    skills: ["Redux Toolkit", "React Router", "useState", "useEffect"],
  },
  {
    category: "API & Tools",
    icon: <FaTools />,
    gradient: "from-orange-500 to-yellow-400",
    skills: ["Axios", "Postman", "RESTful API Development", "Fetch API"],
  },
  {
    category: "Version Control",
    icon: <FaGitAlt />,
    gradient: "from-red-500 to-pink-500",
    skills: ["Git", "GitHub"],
  },
  {
    category: "Deployment",
    icon: <FaCloudUploadAlt />,
    gradient: "from-cyan-500 to-teal-500",
    skills: ["Vercel", "Render", "Netlify"],
  },
];

const About = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-5">
        <motion.h1
          varients={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
          className="text-4xl font-bold text-center"
        >
          My Skills
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-500 mt-4 mb-14"
        >
          Technologies & tools I use to build modern web applications.
        </motion.p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: false, amount: 0.25 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-md"
            >
              <div
                className={`absolute left-0 top-0 h-1 w-full  ${item.gradient}`}
              />

              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-11 w-11 rounded-xl bg-linear-to-r ${item.gradient}
                    text-white flex items-center justify-center text-lg`}
                  >
                    {item.icon}
                  </div>

                  <h2 className="font-semibold text-lg">{item.category}</h2>
                </div>

                <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                  {item.skills.length}
                </span>
              </div>

              <div className="space-y-3">
                {item.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="text-lg">{skillIcons[skill]}</span>

                    <span className="text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
