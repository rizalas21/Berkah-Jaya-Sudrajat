import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const [isScroll, setIsScroll] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Tentang", path: "/tentang" },
    { name: "Layanan", path: "/layanan" },
    { name: "Edukasi", path: "/edukasi" },
    { name: "Kontak", path: "/kontak" },
  ];

  useEffect(() => {
    window.addEventListener("scroll", function () {
      let scrollY = window.scrollY;
      if (scrollY >= 110) return setIsScroll(true);
      if (scrollY <= 110) return setIsScroll(false);
      console.log(scrollY);
    });
  }, []);
  return (
    <header
      className={`w-full sticky top-0 z-50 flex justify-between items-center px-5 py-4 transition-all duration-300 ${
        isScroll
          ? "bg-white/30 backdrop-blur-md shadow-md"
          : "bg-gradient-to-b from-white to-green-50 shadow-md"
      }`}
    >
      <section className="flex h-full items-center text-wrap hover:cursor-pointer">
        <img src="/leaf.svg" alt="not-source" className="md:h-18 h-12" />
        <h2 className="md:text-2xl font-bold w-fit m-0 text-left leading-tight">
          BERKAH JAYA
          <br />
          <span className="ml-0">SUDRAJAT</span>
        </h2>
      </section>

      <nav className="hidden sm:flex justify-between">
        {navLinks.map((item) => (
          <Link
            to={item.path}
            key={item.path}
            className={`px-3 pb-1 md:text-lg font-medium rounded hover:bg-green-600 hover:text-white transition ${
              pathname === item.path ? "bg-green-600 text-white" : ""
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* ini mobile */}
      <button
        className="sm:hidden text-2xl text-green-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <FontAwesomeIcon icon={faTimes} />
        ) : (
          <FontAwesomeIcon icon={faBars} />
        )}
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 sm:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block w-full text-center py-2 text-lg font-medium hover:bg-green-600 hover:text-white transition ${
                pathname === link.path ? "bg-green-600 text-white" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
