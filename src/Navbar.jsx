import F1logo from "./assets/f1logo.png";
import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-[90%] sm:w-200 h-10 sm:h-15
        flex items-center justify-between px-8 py-4 
        rounded-full 
        bg-white/10 
        backdrop-blur-md 
        border border-white/20
        shadow-lg
        relative">
        
        {/* Logo on LEFT side */}
        <a href="/" className="flex items-center gap-2 text-white font-semibold text-lg">
          <img src={F1logo} className="h-5" alt="F1 Logo" />
        </a>

        {/* Desktop Links (hidden on mobile) */}
        <div className="hidden sm:flex gap-8 text-white font-semibold text-base">
          <a href="#home" className="hover:text-red-500 transition">Home</a>
          <a href="#standings" className="hover:text-red-500 transition">Standings</a>
        </div>

        {/* Spacer - pushes hamburger to right on mobile */}
        <div className="sm:hidden"></div>

        {/* Hamburger Button on RIGHT side */}
        <button 
          onClick={toggleMenu}
          className="sm:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div className={`
        sm:hidden
        fixed left-1/2 -translate-x-1/2
        w-[90%] mt-2
        bg-white/10 
        backdrop-blur-md 
        border border-white/20
        rounded-2xl
        shadow-lg
        overflow-hidden
        transition-all duration-300 ease-in-out
        z-40
        ${isOpen ? 'max-h-60 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}
      `}>
        <div className="flex flex-col items-center gap-4 text-white/80 font-medium">
          <a 
            href="#home" 
            className="hover:text-red-500 transition w-full text-center py-2"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a 
            href="#standings" 
            className="hover:text-red-500 transition w-full text-center py-2"
            onClick={() => setIsOpen(false)}
          >
            Standings
          </a>
        </div>
      </div>
    </>
  );
}

export default Navbar;