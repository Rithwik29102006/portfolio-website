export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-green-100 to-green-50">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-10">Contact Me</h2>
      <div className="max-w-xl mx-auto text-center px-6">
        <p className="text-gray-600 mb-6">
          I’d love to connect! Feel free to reach out via email or LinkedIn.
        </p>
        <div className="flex justify-center gap-6">
          <a
            href="mailto:youremail@example.com"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md"
          >
            Email Me
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl border-2 border-green-600 text-green-700 hover:bg-green-50"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
