import { useEffect, useState } from "react";
import {
  HiMenu,
  HiX,
  HiUser,
  HiHome,
  HiInformationCircle,
  HiBriefcase,
  HiCurrencyDollar,
  HiMail,
  HiLogout,
  HiCog,
  HiChartBar,
  HiUserAdd,
  HiSearch,
} from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { FloatingInput } from "../common/InputFloting";
import { BiMailSend } from "react-icons/bi";
import Button from "../common/Button";
import FilterSearch from "./FilterSearch";
import NavMenu from "../common/NavMenu";
import NavMobileMenu from "../common/NavMobileMenu";

const authLinks = [
  {
    name: "S'inscrire",
    href: 'none',
    icon: HiUserAdd,
  },

  {
    name: "Connexion",
    href: 'none',
    icon: HiUserAdd,
  },
];

const userMenuItems = [
  { name: "Dashboard", href: "none", icon: HiChartBar },
  { name: "Settings", href: "none", icon: HiCog },
  { name: "Earnings", href: "none", icon: HiCurrencyDollar },
  { name: "Sign out", href: "none", icon: HiLogout },
];

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const user = null;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
  <>
    <nav
      className={`sticky top-0 left-0 right-0 z-50 pb-5 transition-all duration-500 border-b border-[var(--color-border)]/20 ${
        scrollY > 50
          // Utilisation de bg-[var(--color-bg-primary)] avec opacité et flou
          ? "bg-(--color-accent-light) backdrop-blur-md border-b border-(--color-border)/70 shadow-lg"
          : "bg-(--color-bg-quaternary)"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group font-felix">
            {/* Dégradé avec les valeurs arbitraires pour le background */}
            <div 
               className="w-10 h-10 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300"
               style={{ 
                   // Le dégradé DOIT utiliser 'style' car il est trop complexe pour la syntaxe arbitraire simple
                   background: 'linear-gradient(to bottom right, var(--color-brand-primary), var(--color-accent))' 
               }}
            >
              <span className="text-xl font-bold text-[var(--color-text-light)]">PS</span>
            </div>
            <span className="text-2xl font-bold text-[var(--color-text-primary)]">
              Home<span className="text-[var(--color-brand-primary)]">Connect</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 font-roboto">
            <NavMenu />
          </div>

          {/* Right Side - User Menu & Mobile Toggle */}
          <div className="flex items-center space-x-3 font-body">
            {/* Auth link */}
            {!user && (
              <div className="hidden md:flex items-center space-x-2">
                {/* S'inscrire Button (CTA) */}
                <NavLink
                   to={authLinks[0].href}
                   // BG et TEXT en valeurs arbitraires
                   className="flex items-center space-x-2 px-5 py-2 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-[var(--color-brand-primary)]/30
                    bg-(--color-brand-primary-hover) text-[var(--color-text-light)]"
                >
                   <HiUserAdd className="text-lg" />
                     <span className="font-medium">{authLinks[0].name}</span>
                </NavLink>

                {/* Connexion Button (standard) */}
                <NavLink
                    to={authLinks[1].href}
                    className="px-5 py-2 rounded-lg transition-all duration-300 transform text-[var(--color-text-secondary)] hover:text-[var(--color-brand-primary)]"
                >
                    <span className="font-medium">{authLinks[1].name}</span>
                </NavLink>
              </div>
            )}

            {/* User Menu */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-all duration-300"
                >
                  <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ 
                        // Le dégradé DOIT utiliser 'style'
                        background: 'linear-gradient(to bottom right, var(--color-brand-primary), var(--color-accent))' 
                      }}
                    >
                    <HiUser className="text-xl text-[var(--color-text-light)]" />
                  </div>
                </button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div 
                      className="absolute right-0 mt-2 w-56 rounded-lg shadow-2xl z-50 overflow-hidden border border-[var(--color-border)] 
                      bg-[var(--color-bg-primary)]"
                    >
                    <div 
                        className="px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                      >
                      <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                        Fanion
                      </p>
                      <p className="text-xs truncate text-[var(--color-text-secondary)]">
                        fanion@gmail.com
                      </p>
                    </div>
                    <ul className="py-2">
                      {userMenuItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <li key={index}>
                            <a
                              href={item.href}
                              className="flex items-center space-x-3 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-primary)]/10         hover:text-[var(--color-brand-primary)] transition-all duration-200"
                              >
                              <Icon className="text-base" />
                              <span>{item.name}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)]/10 rounded-lg transition-all duration-300"
            >
              {isMenuOpen ? (
                <HiX className="text-2xl" />
              ) : (
                <HiMenu className="text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div 
               className="md:hidden mt-4 pb-4 border-t border-[var(--color-border)]/70 relative z-41 bg-[var(--color-bg-primary)]"
            >
            <NavMobileMenu />
          </div>
        )}
      </div>

      {/* Overlay for closing dropdowns */}
      {(isMenuOpen || isUserMenuOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsMenuOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}

      <div className="">
        <FilterSearch />
      </div>
    </nav>
  </>
  );
};

export default Navbar;