import React from "react";
import { NavLink } from "react-router-dom";
import Madrid from "../assets/real.svg";
import { Link } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    `relative py-1 hover:text-(--rm-gold) after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-(--rm-gold) after:transition-all after:duration-300 ${
      isActive ? "text-(--rm-gold) after:w-full" : "after:w-0"
    }`;

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center mt-8 pt-4 pb-4">
        <Link to="/">
          <img src={Madrid} alt="Real Madrid logo" className="w-20 h-20" />
        </Link>
        <p className="text-2xl mt-4 font-bold">HALA MADRID</p>
      </div>

      <div className="flex items-center gap-4 text-amber-100 text-[16px]">
        <NavLink to="/" end className={linkClass}>
          Asosiy
        </NavLink>
        <NavLink to="/history" className={linkClass}>
          Tarix & Kuboklar
        </NavLink>
        <NavLink to="/players" className={linkClass}>
          O'yinchilar
        </NavLink>
        <NavLink to="/museum" className={linkClass}>
          Bernabeo stadion & Muzeyi
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar;
