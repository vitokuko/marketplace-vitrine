import React from "react";
import banniere from "../../assets/Banniere.png";
import { Link } from "react-router-dom";

const Carousel: React.FC = () => {
  return (
    <section
      className="relative text-white w-full flex items-center justify-start"
      style={{
        minHeight: "500px",
        backgroundImage: `url(${banniere})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full max-w-6xl text-left flex flex-col items-start justify-center h-full px-8 md:px-24 py-16">
        <h1 className="text-2xl md:text-5xl font-bold mb-4">
          Gérez vos <span className="text-blue-300">commandes</span>, paiements
          <br />
          et <span className="text-blue-300">livraisons</span> en un seul
          endroit
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Une solution simple et rapide pour les commerçants et entrepreneurs au
          Sénégal
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-start items-start">
          <Link
            to="/formulaire"
            className="px-6 py-3 rounded-lg font-medium transition-colors 
                   bg-[#389EBF] text-white 
                   hover:bg-white hover:text-[#002183]"
          >
            Essayer maintenant
          </Link>
          <button
            className="px-6 py-3 rounded-lg font-medium transition-colors 
             bg-white text-[#002183] border border-[#389EBF] 
             hover:bg-[#389EBF] hover:text-white flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.211 11.106L9.737 7.868A1.2 1.2 0 0 0 8 8.942v6.116a1.2 1.2 0 0 0 1.737 1.074l6.474-3.238a1 1 0 0 0 0-1.788"
                />
                <circle cx="12" cy="12" r="9" />
              </g>
            </svg>
            Voir la vidéo de Démo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Carousel;