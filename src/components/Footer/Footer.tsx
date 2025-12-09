import { Facebook, Instagram, X } from "lucide-react";
import footerBg from "../../assets/Footer.png";
import logoPapsBg from "../../assets/logo_paps.png";


const Footer = () => {
  return (
    <footer
      className="text-white bg-cover bg-center w-full overflow-hidden"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center mb-4 justify-start">
              <img src={logoPapsBg} alt="Paps logo" className="h-8 sm:h-10 mr-2" />
            </div>
            <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed max-w-xs text-left">
              Pap's Market propose une solution de gestion logistique, via une
              interface simple et intuitive, dédiée aux commerçants et aux PME
              d'Afrique.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-base sm:text-lg font-semibold relative mb-3 text-left w-full">
              Navigation rapide
              <span className="absolute -bottom-1 left-0 w-12 sm:w-16 h-0.5 bg-teal-500"></span>
            </h3>
            <ul className="mt-2 space-y-1 sm:space-y-2 text-gray-300 text-sm text-left w-full">
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Accueil</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Modules</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Fonctionnalités</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Abonnements</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Témoignages</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-base sm:text-lg font-semibold relative mb-3 text-left w-full">
              À propos
              <span className="absolute -bottom-1 left-0 w-12 sm:w-16 h-0.5 bg-teal-500"></span>
            </h3>
            <ul className="mt-2 space-y-1 sm:space-y-2 text-gray-300 text-sm text-left w-full">
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Conditions</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Politiques de confidentialité</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Mentions légales</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Cookies</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-base sm:text-lg font-semibold relative mb-3 text-left w-full">
              Support
              <span className="absolute -bottom-1 left-0 w-8 sm:w-10 h-0.5 bg-teal-500"></span>
            </h3>
            <ul className="mt-2 space-y-1 sm:space-y-2 text-gray-300 text-sm text-left w-full">
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Contact</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Documentation</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors block">Démo</a></li>
            </ul>

            <div className="mt-4 w-full">
              <p className="text-xs sm:text-sm font-medium mb-2 text-left">Suivez-nous</p>
              <div className="flex space-x-2 sm:space-x-3 justify-start">
                <a className="bg-gray-800/50 hover:bg-gray-700/60 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors">
                  <X className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
                <a className="bg-gray-800/50 hover:bg-gray-700/60 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors">
                  <Facebook className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
                <a className="bg-gray-800/50 hover:bg-gray-700/60 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors">
                  <Instagram className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
                <a className="bg-gray-800/50 hover:bg-gray-700/60 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-sm sm:text-lg">♪</span> {/* TikTok */}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 sm:px-6 lg:px-8 text-center text-gray-400 text-xs sm:text-sm">
          © 2025 Pap's Market - Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;