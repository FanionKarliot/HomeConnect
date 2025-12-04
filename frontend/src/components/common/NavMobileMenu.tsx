import {
  HiBriefcase,
  HiCurrencyDollar,
  HiHome,
  HiInformationCircle,
  HiMail,
  HiUserAdd,
} from "react-icons/hi";
import { NavLink } from "react-router-dom";

const NavMobileMenu = () => {
  const navLinks = [
    {
      name: "Home",
      href: "none",
      icon: HiHome,
    },
    { name: "About", href: "none", icon: HiInformationCircle },
    { name: "Services", href: "none", icon: HiBriefcase },
    { name: "Pricing", href: "none", icon: HiCurrencyDollar },
    { name: "Contact", href: "none", icon: HiMail },
  ];

  const authLinks = [
    {
      name: "S'inscrire",
      href: "none",
      icon: HiUserAdd,
    },

    {
      name: "Connexion",
      href: "none",
      icon: HiUserAdd,
    },
  ];

  return (
    <>
      <ul className="space-y-2 pt-4">
                     {" "}
        {navLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <li key={index}>
                                 {" "}
              <NavLink
                to={link.href}
                className={({ isActive }) => `
                        flex items-center space-x-3 px-4 py-3 rounded-lg
                        transition-all duration-300
                        font-body ${
                  isActive
                    ? "bg-[var(--color-brand-primary)] text-[var(--color-text-light)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-primary)]/10 hover:text-[var(--color-brand-primary)]"
                }
                      `}
              >
                                      <Icon className="text-xl" />             
                        <span className="font-medium">{link.name}</span>       
                           {" "}
              </NavLink>
                               {" "}
            </li>
          );
        })}
                     {" "}
        {authLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <li key={index}>
                                 {" "}
              <NavLink
                to={link.href}
                className={({ isActive }) => `
                              flex items-center space-x-3 px-4 py-3 rounded-lg
                              transition-all duration-300 border-2 font-body
                              ${
        isActive
          ? // Bouton actif : Fond = primary, Texte = light, Bordure = transparent
            "border-transparent bg-[var(--color-brand-primary)] text-[var(--color-text-light)]"
          : // Bouton inactif : Bordure = primary, Texte = primary, Hover = light
            "border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] hover:bg-[var(--color-primary-light)]"
      }
                            `}
              >
                                      <Icon className="text-xl" />             
                        <span className="font-medium">{link.name}</span>       
                           {" "}
              </NavLink>
                               {" "}
            </li>
          );
        })}
                   {" "}
      </ul>
    </>
  );
};

export default NavMobileMenu;
