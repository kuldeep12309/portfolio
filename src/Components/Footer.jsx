import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

const Footer = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "Thanks for visiting!",
        "Let's build something awesome.",
        "Full Stack Developer",
      ],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <footer
      className="relative mt-10 pt-14 pb-8 overflow-hidden
      bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white"
    >
      <div className="relative max-w-5xl mx-auto px-4 text-center">
        <h3 className="text-xl sm:text-2xl font-semibold mb-8 ">
          <span ref={typedRef} className="text-amber-400"></span>
        </h3>

        <div className="flex items-center justify-center gap-4 mb-8">
          <a
            href="https://github.com/kuldeep12309/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold
              border border-white/20 text-slate-200
            hover:bg-linear-to-l hover:bg-white hover:to-violet-600 hover:text-white hover:border-transparent duration-300"
          >
            <FaGithub />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/kuldeep-gupta-a0b299327/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold
              border border-indigo-400/40 text-indigo-200
              hover:bg-linear-to-r hover:bg-white hover:to-violet-600 hover:text-white hover:border-transparent
              transition-all duration-300"
          >
            <FaLinkedin />
            LinkedIn
          </a>
        </div>

        <hr className="border-white/10" />

        <p className="mt-6 text-sm text-slate-400 flex items-center justify-center gap-1.5 flex-wrap">
          &copy; {new Date().getFullYear()}{" "}
          <strong className="text-white font-semibold">Kuldeep Gupta</strong>.
          Built with <FaHeart className="text-rose-500 mx-0.5" size={12} /> and
          lots of coffee.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
