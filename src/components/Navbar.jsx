import React, { useState } from "react";
import { RiMenuLine, RiCloseLine } from "react-icons/ri";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white border-b border-gray-700 ">
      <div className="flex justify-between items-center px-6 md:px-16 h-[80px] font-bold text-lg ">
        {/* Logo */}
        <h1>
          MERN Stack{" "}
          <span className="text-[rgb(87,78,192)]">Developer</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-semibold">
          <li><a href="#about" className="nav-link">About</a></li>
          <li><a href="#skills" className="nav-link">Skills</a></li>
          <li><a href="#projects" className="nav-link">Projects</a></li>
          <li><a href="#contact" className="nav-link">Contact</a></li>
        </ul>

        {/* Mobile Icon */}
        <div className="md:hidden text-2xl cursor-pointer">
          {open ? (
            <RiCloseLine onClick={() => setOpen(false)} />
          ) : (
            <RiMenuLine onClick={() => setOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col items-center gap-6 py-6 bg-black border-t border-gray-700">
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setOpen(false)}>Skills</a></li>
          <li><a href="#projects" onClick={() => setOpen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
