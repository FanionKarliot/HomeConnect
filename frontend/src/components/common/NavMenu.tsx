import { HiBriefcase, HiCurrencyDollar, HiHome, HiInformationCircle, HiMail } from "react-icons/hi";
import { NavLink } from "react-router-dom";

const NavMenu = () => {
  const navLinks = [
    {
      name: 'Home',
      href: 'none',
      icon: HiHome,
    },
    { name: "About", href: "none", icon: HiInformationCircle },
    { name: "Services", href: "none", icon: HiBriefcase },
    { name: "Pricing", href: "none", icon: HiCurrencyDollar },
    { name: "Contact", href: "none", icon: HiMail },
  ];

  return (
    <>
      {navLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={index}
                  to={link.href}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        // Activation
                        ? "bg-[var(--color-brand-primary)] text-[var(--color-text-light)]"
                        // Inactif + Hover
                        : "text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-primary)]/10 hover:text-[var(--color-brand-primary)]"
                    }`
                  }
                >
                  <Icon className="text-lg" />
                  <span className="font-medium">{link.name}</span>
                </NavLink>
              );
            })}
    </>
  );
};

export default NavMenu;
