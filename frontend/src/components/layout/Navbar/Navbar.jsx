import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaWhatsapp } from "react-icons/fa";

import Container from "../../common/Container/Container";
import Logo from "../../common/Logo/Logo";
import Button from "../../common/Button/Button";

import MobileDrawer from "./MobileDrawer";

import { NAVIGATION } from "../../../config/navigation";
import { CONTACT } from "../../../config/contact";

import useScroll from "../../../hooks/useScroll";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrolled = useScroll();

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-40 w-full transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg" : "bg-white/90 backdrop-blur-md"
        }`}
      >
        <Container>
          <div className="flex h-20 items-center justify-between">
            <Logo />

            {/* Desktop */}

            <nav className="hidden lg:flex items-center gap-8">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-medium transition ${
                      isActive
                        ? "text-[#F4A261]"
                        : "text-gray-700 hover:text-[#0F4C81]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Right */}

            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-green-600 hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>

              <Button>Book Now</Button>
            </div>

            {/* Mobile */}

            <button onClick={() => setOpen(true)} className="lg:hidden">
              <FaBars size={26} />
            </button>
          </div>
        </Container>
      </header>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Navbar;
