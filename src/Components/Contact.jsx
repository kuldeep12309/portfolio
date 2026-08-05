import { useForm } from "react-hook-form";
import { useState } from "react";
import { cardVariants } from "../animations/cardVariants";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaCheckCircle,
} from "react-icons/fa";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    setSubmitted(false);
    const { message } = data;

    const whatsappMessage = encodeURIComponent(message);
    const phoneNumber = "918418835697";

    await new Promise((resolve) => setTimeout(resolve, 800));

    window.open(
      `https://wa.me/${phoneNumber}?text=${whatsappMessage}`,
      "_blank",
    );

    reset();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass = "w-full px-4 py-2 rounded-lg border border-slate-300 fo";

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-10 left-10 w-72 h-72 bg-indigo-200/40 rounded-full blur-3xl"
          varients={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
        />
        <motion.div
          className="absolute bottom-0 right-10 w-72 h-72 bg-violet-200/40 rounded-full blur-3xl"
          varients={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <motion.h1
          className="text-4xl font-bold text-center text-slate-800"
          varients={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
        >
          Get In Touch
        </motion.h1>
        <motion.p
          className="text-center text-slate-500 mt-3 mb-14 max-w-xl mx-auto"
          va
          varients={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
        >
          Have a project in mind or just want to say hi? Drop a message below.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-5 rounded-2xl overflow-hidden
            bg-white/80 backdrop-blur-md border border-white/60 shadow-xl shadow-indigo-100"
          variants={cardVariants}
          viewport={{ once: false, amount: 0.25 }}
        >
          {/* Left: Info panel — deep navy/indigo with gold accent */}
          <div className="md:col-span-2 bg-blue-950   text-white p-8 flex flex-col justify-between overflow-hidden">
            {/* subtle decorative glow */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />

            <div className="relative">
              <span className="inline-block text-xs font-semibold tracking-widest text-amber-400 mb-3">
                CONTACT
              </span>
              <h3 className="text-xl font-semibold mb-2">Let's talk</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Fastest way to reach me is WhatsApp — just fill the form and
                it'll open a chat directly.
              </p>
            </div>

            <div className="relative space-y-4 mt-8">
              <a
                href="mailto:kuldeepgupta8800@gmail.com"
                className="flex items-center gap-3 text-sm text-slate-200 hover:text-amber-400 hover:translate-x-1 transition-all duration-300"
              >
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10">
                  <FaEnvelope />
                </span>
                kuldeepgupta8800@gmail.com
              </a>
              <a
                href="tel:+918418835697"
                className="flex items-center gap-3 text-sm text-slate-200 hover:text-amber-400 hover:translate-x-1 transition-all duration-300"
              >
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10">
                  <FaPhoneAlt />
                </span>
                +91 8418835697
              </a>
              <a
                href="https://linkedin.com/in/kuldeep-gupta-a0b299327"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-200 hover:text-amber-400 hover:translate-x-1 transition-all duration-300"
              >
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10">
                  <FaLinkedin />
                </span>
                LinkedIn
              </a>
              <a
                href="https://github.com/kuldeep12309"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-200 hover:text-amber-400 hover:translate-x-1 transition-all duration-300"
              >
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10">
                  <FaGithub />
                </span>
                GitHub
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="md:col-span-3 p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-slate-500 mb-1.5"
                  >
                    NAME (optional)
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Your name"
                    autoComplete="off"
                    className={inputClass}
                    {...register("name")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-slate-500 mb-1.5"
                  >
                    EMAIL (optional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    autoComplete="off"
                    className={inputClass}
                    {...register("email", {
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-500 mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-slate-500 mb-1.5"
                >
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-none ${errors.message
                      ? "border-rose-400 focus:ring-rose-100 focus:border-rose-400"
                      : ""
                    }`}
                  {...register("message", { required: "Message is required" })}
                ></textarea>
                {errors.message && (
                  <p className="text-xs text-rose-500 mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                varients={cardVariants}
                viewport={{ once: false, amount: 0.25 }}
                className="w-full flex items-center justify-center gap-2 text-white border-2 hover:bg-green-700  bg-green-500 rounded h-14 font-semibold text-sm
              "
              >
                <FaWhatsapp size={16} className="text-shadow-indigo-200" />
                {isSubmitting ? "Sending..." : "Send on WhatsApp"}
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    varients={cardVariants}
                    viewport={{ once: false, amount: 0.25 }}
                    className="flex items-center gap-2 text-sm text-indigo-700 bg-indigo-700
                      border border-black  rounded-lg px-4 py-3"
                  >
                    <FaCheckCircle className="text-amber-500" />
                    Message sent successfully on WhatsApp!
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
