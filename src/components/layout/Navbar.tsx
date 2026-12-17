import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "../ui/Logo";
import { navigation } from "../../config/site";

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOuvert(false), [pathname]);

  const classeLien = ({ isActive }: { isActive: boolean }) =>
    `border-b py-1 transition-colors hover:text-prune ${isActive ? "border-prune text-prune" : "border-transparent"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-encre/10 bg-pierre/95 backdrop-blur">
      <div className="conteneur flex h-20 items-center justify-between">
        <Link to="/" aria-label="Maison Aelya, accueil">
          <Logo className="text-3xl" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden gap-8 lg:flex">
          {navigation.map((l) => (
            <NavLink key={l.to} to={l.to} className={classeLien} end>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="p-2 lg:hidden"
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? "Fermer" : "Menu"}
        </button>
      </div>

      {ouvert && (
        <nav id="menu-mobile" className="conteneur flex flex-col items-start gap-4 pb-6 text-lg lg:hidden">
          {navigation.map((l) => (
            <NavLink key={l.to} to={l.to} className={classeLien} end>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
