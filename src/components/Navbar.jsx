import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    { label: "Admin", to: "/" },
    { label: "Instructor", to: "/instructor" },
    { label: "Student", to: "/register" },
  ];

  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-white/80 backdrop-blur-md md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
      {/* Logo */}
      <div className="px-6 py-5">
        <Link to="/" className="text-xl font-bold text-slate-900">
          Online Course
        </Link>
      </div>

    
      <nav className="flex-1 px-3 pb-4">
        <ul className="flex gap-2 overflow-x-auto md:flex-col md:gap-1 md:overflow-visible">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end
                className={({ isActive }) =>
                  `block whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-violet-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-violet-100 hover:text-violet-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

     
      <div className="hidden border-t border-slate-200 px-6 py-4 text-xs text-slate-500 md:block">
        © 2026 Online Course
      </div>
    </aside>
  );
}

export default Navbar;