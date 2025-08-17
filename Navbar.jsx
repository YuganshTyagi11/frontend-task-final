import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white">
      <div className="flex justify-between items-center max-w-5xl mx-auto p-4">
        <a href="/" className="text-xl font-bold">MyApp</a>

        <button
          className="md:hidden text-2xl leading-none"
          aria-label="Toggle Menu"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul className={`md:flex gap-6 ${open ? "block" : "hidden"} md:block mt-2 md:mt-0`}>
          <li><a href="/" className="hover:underline">Home</a></li>
          <li><a href="#about" className="hover:underline">About</a></li>
          <li><a href="#contact" className="hover:underline">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
