import { NavLink, Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

const links = [
  ["/projects", "Projects"],
  ["/skills", "Skills"],
  ["/achievements", "Achievements"],
];

export default function SiteLayout({ children, dark, onToggleTheme }) {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand-mark" aria-label="GP home">
            GP
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <span>
          Designed and Developed by <strong>Glen Paul Marquez</strong>
        </span>
      </footer>
    </>
  );
}