import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; 
import logoPaps from "../../assets/logo-paps.png";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (id: string) => {
    if (location.pathname !== "/") {
      
      navigate("/", { state: { targetId: id } });
    } else {
      scrollToSection(id);
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const targetId = (location.state as { targetId?: string })?.targetId;
    if (targetId) {
      setTimeout(() => {
        scrollToSection(targetId);
      }, 400); // délai pour s'assurer que la page est chargée
      window.history.replaceState({}, ""); // Nettoyer l'état après le scroll
    }
  }, [location]);

  const navItems = [
    { id: "accueil", label: "Accueil" },
    { id: "modules", label: "Modules" },
    { id: "features", label: "Fonctionnalités" },
    { id: "testimonials", label: "Témoignages" },
    { id: "pricing", label: "Abonnements" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-white shadow-md"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-3 px-4 sm:py-4 sm:px-6">
        {/* Logo */}
        <div className="flex items-center">
          <button
            onClick={() => handleNavClick("accueil")}
            className="focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-lg transition-transform hover:scale-105"
          >
            <img src={logoPaps} alt="Paps Logo" className="h-7 sm:h-8" />
          </button>
        </div>

        <ul className="hidden lg:flex space-x-6 font-medium text-gray-700">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className={`py-2 px-1 transition-all duration-200 hover:text-[#389EBF] border-b-2 border-transparent hover:border-[#389EBF] ${
                  item.id === "accueil" ? "text-[#389EBF] font-semibold" : ""
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center space-x-3">
          <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            🌐 FR
          </button>
          <Link
            to="/formulaire"
            className="px-5 py-2.5 rounded-lg font-medium transition-all duration-200 
             bg-[#389EBF] text-white 
             hover:bg-[#2F7FA0] hover:shadow-md
             focus:outline-none focus:ring-2 focus:ring-[#389EBF] focus:ring-opacity-50
             whitespace-nowrap"
          >
            Commencer maintenant
          </Link>
        </div>

        <button
          className="lg:hidden p-2 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-lg"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div
        className={`lg:hidden bg-white shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col space-y-1 px-6 pb-4 font-medium text-gray-700">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left py-3 px-2 rounded-lg hover:bg-gray-50 hover:text-[#389EBF] transition-colors"
              >
                {item.label}
              </button>
            </li>
          ))}

          <li className="border-t border-gray-200 pt-3 mt-2">
            <div className="flex flex-col space-y-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
                🌐 FR
              </button>
              <Link
                to="/formulaire"
                className="px-4 py-3 rounded-lg font-medium text-center transition-all
                bg-[#389EBF] text-white hover:bg-[#2F7FA0] hover:shadow-md
                whitespace-nowrap"
                onClick={() => setIsOpen(false)}
              >
                Commencer maintenant
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
