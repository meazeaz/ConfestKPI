// src/components/layout/Navbar.jsx

import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const normalLink = "font-normal text-gray-300 hover:text-white py-2";
  const activeLink = "font-bold text-white py-2";

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#001F54] text-white px-4 sm:px-8 py-3 z-50">
      <div className="flex justify-between items-center">
        <div className="text-xl font-bold">
          <NavLink to="/" onClick={handleLinkClick}>
            CONFEST
          </NavLink>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>

        <ul className="hidden md:flex justify-end space-x-6 lg:space-x-8">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              Beranda
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about-us"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/perlombaan"  
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              Competition
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/lomba-sma"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              Lomba SMA/SMK/Sederajat
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/lomba-s1"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              Lomba S1/Sederajat
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/lomba-internal"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              Lomba Internal KPI UIKA
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/timeline"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              Timeline
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/faq"
              className={({ isActive }) =>
                isActive ? activeLink : normalLink
              }>
              FAQ
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Menu Dropdown untuk Mobile */}
      <ul
        // PERUBAHAN DI SINI: `items-center` diubah menjadi `items-end pr-8`
        className={`md:hidden flex flex-col items-end pr-8 space-y-4 bg-[#001F54] absolute top-full left-0 w-full transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-screen py-4 opacity-100"
            : "max-h-0 py-0 opacity-0 overflow-hidden"
        }`}>
        <li>
          <NavLink
            to="/"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            Beranda
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about-us"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/perlombaan"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            Competition
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/lomba-sma"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            Lomba SMA/SMK/Sederajat
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/lomba-s1"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            Lomba S1/Sederajat
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/lomba-internal"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            Lomba Internal KPI UIKA
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/timeline"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            Timeline
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/faq"
            onClick={handleLinkClick}
            className={({ isActive }) => (isActive ? activeLink : normalLink)}>
            FAQ
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
