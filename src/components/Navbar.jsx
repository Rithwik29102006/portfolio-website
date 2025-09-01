import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-green-50/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        <h1 className="text-green-800 font-bold text-xl">Harsh's Folio</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-green-700 font-medium">
          <li><a href="#home" className="hover:text-green-900">Home</a></li>
          <li><a href="#about" className="hover:text-green-900">About</a></li>
          <li><a href="#projects" className="hover:text-green-900">Projects</a></li>
          <li><a href="#experience" className="hover:text-green-900">Experience</a></li>
          <li><a href="#contact" className="hover:text-green-900">Contact</a></li>
        </ul>

        {/* Mobile Menu */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-green-700">
          ☰
        </button>

        {isOpen && (
          <div className="absolute top-16 right-6 bg-white shadow-lg rounded-lg p-4 md:hidden">
            <ul className="flex flex-col space-y-4 text-green-700">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
