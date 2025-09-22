

import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="navbar bg-base-100 shadow-md px-6">
      
      <div className="flex flex-col items-center">
        
        <img
          src="/logo.jpg" 
          alt="Afroza Begum General Hospital Logo"
          className="w-20 h-8 object-contain"
        />
        
        <span className="text-xl font-bold text-red-600 leading-tight">
          Afroza Begum
        </span>
        <span className="text-sm font-semibold text-black tracking-wide">
          General Hospital
        </span>
      </div>

      <div className="ml-auto relative" ref={menuRef}>
        
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li className="hover:text-red-600 cursor-pointer">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-red-600 cursor-pointer">
            <Link to="/about">About Us</Link>
          </li>
          <li className="hover:text-red-600 cursor-pointer">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="btn btn-ghost btn-square text-2xl"
          >
            ☰
          </button>

          {open && (
            <ul className="absolute right-0 mt-3 w-48 menu menu-sm bg-base-100 rounded-box shadow-lg z-50">
              <li>
                <Link to="/" className="hover:text-red-600" onClick={() => setOpen(false)}>Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-600" onClick={() => setOpen(false)}>About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-red-600" onClick={() => setOpen(false)}>Contact</Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}



