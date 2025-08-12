import { useState } from 'react';
import { Link } from 'react-scroll';
import { Menu2, X } from 'tabler-icons-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  return (
    <nav className="fixed w-full bg-[#0A192F] text-[#64FFDA] z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Animated IG Hexagon Logo */}
        <Link
  to="Home"
  smooth={true}
  duration={500}
  className="cursor-pointer"
  onClick={handleClose}
>
  <div className="animate-logo hover:rotate-12 transition-transform duration-500">
    <svg
      viewBox="0 0 100 100"
      className="w-12 h-12 fill-none stroke-[#64FFDA] stroke-[3] hover:scale-105 transition-all duration-300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="50,5 90,25 90,75 50,95 10,75 10,25"
        className="fill-transparent"
      />
      <text
        x="50%"
        y="55%"
        textAnchor="middle"
        fontSize="30"
        fill="#64FFDA"
        font-family="'Inter', sans-serif"
        fontWeight=""
        dy=".3em"
      >
        IG
      </text>
    </svg>
  </div>
</Link>


        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-sm font-medium">
          <Link to="Home" smooth={true} duration={500} className="cursor-pointer hover:underline">
            Home
          </Link>
          <Link to="About" smooth={true} duration={500} className="cursor-pointer hover:underline">
            About
          </Link>
          <Link to="Certificates" smooth={true} duration={500} className="cursor-pointer hover:underline">
            Certificates
          </Link>
          <Link to="Projects" smooth={true} duration={500} className="cursor-pointer hover:underline">
            Projects
          </Link>
          <Link to="Skills" smooth={true} duration={500} className="cursor-pointer hover:underline">
            Skills
          </Link>
          <Link to="Contact" smooth={true} duration={500} className="cursor-pointer hover:underline">
            Contact
          </Link>
          <a
            href="/MERN_C.V.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="bg-transparent border border-[#64FFDA] text-[#64FFDA] px-4 py-2 rounded hover:bg-[#64FFDA] hover:text-[#0A192F] transition duration-300 font-medium"
            >
            Resume
            </a>
        </div>
        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={handleToggle}>
            {isOpen ? (
              <X size={28} className="text-[#64FFDA]" />
            ) : (
              <Menu2 size={28} className="text-[#64FFDA]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0A192F] px-6 pb-4 flex flex-col items-center space-y-4">
          <Link to="Home" smooth={true} duration={500} onClick={handleClose} className="cursor-pointer hover:underline">
            Home
          </Link>
          <Link to="About" smooth={true} duration={500} onClick={handleClose} className="cursor-pointer hover:underline">
            About
          </Link>
          <Link to="Certificates" smooth={true} duration={500} onClick={handleClose} className="cursor-pointer hover:underline">
            Certificates
          </Link>
          <Link to="Projects" smooth={true} duration={500} onClick={handleClose} className="cursor-pointer hover:underline">
            Projects
          </Link>
          <Link to="Skills" smooth={true} duration={500} onClick={handleClose} className="cursor-pointer hover:underline">
            Skills
          </Link>
          <Link to="Contact" smooth={true} duration={500} onClick={handleClose} className="cursor-pointer hover:underline">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Header;
