import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-green-50 to-green-100 px-4">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-green-800"
      >
        Harshasri Karthikeya Thumuluri
      </motion.h1>

      <p className="mt-4 text-xl font-medium text-green-700">
        Java Developer | Machine Learning Enthusiast
      </p>

      <p className="mt-2 max-w-2xl text-gray-600">
        Building efficient backend systems using Java, Spring Boot & modern tools
      </p>

      <div className="mt-8 flex gap-4">
        <a href="#projects" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md">
          View Projects
        </a>
        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 rounded-xl border-2 border-green-600 text-green-700 hover:bg-green-50"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
