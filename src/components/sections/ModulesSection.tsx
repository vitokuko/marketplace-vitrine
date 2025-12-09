import React from "react";
import commande from "../../assets/icons/commandes.svg";
import suivi from "../../assets/icons/suivi_paiement.svg";
import livraisons from "../../assets/icons/livraisons.svg";
import stocks from "../../assets/icons/stocks.svg";
import reports from "../../assets/icons/reports.svg";
import notifications from "../../assets/icons/notif.svg";

const ModulesSection: React.FC = () => {
  const modules = [
    {
      icon: commande,
      title: "Gestion des commandes",
      description:
        "Centralisez toutes vos commandes en un seul endroit et suivez-les en temps réel.",
    },
    {
      icon: suivi,
      title: "Suivi des paiements",
      description:
        "Gardez un œil sur vos transactions et assurez-vous d'être payé à temps.",
    },
    {
      icon: livraisons,
      title: "Suivi des livraisons",
      description:
        "Suivez chaque livraison étape par étape pour offrir plus de transparence à vos clients.",
    },
    {
      icon: stocks,
      title: "Gestion du stock",
      description:
        "Anticipez vos besoins grâce à une gestion simple et précise de votre inventaire.",
    },
    {
      icon: reports,
      title: "Rapports et statistiques",
      description:
        "Analysez vos ventes et vos performances pour prendre les meilleures décisions.",
    },
    {
      icon: notifications,
      title: "Notifications automatiques clients",
      description:
        "Informez vos clients instantanément par SMS ou e-mail.",
    },
  ];

  return (
    <section className="bg-gray-50 py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 xl:px-12 text-center">
      {/* Titre */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">
        Modules principaux de la plateforme
      </h2>
      <p className="text-sm sm:text-base text-gray-600 mb-8 sm:mb-10 md:mb-12">
        Des modules pensés pour répondre à vos besoins
      </p>

      {/* Cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {modules.map((mod, index) => (
          <div
            key={index}
            tabIndex={0}
            className="cursor-pointer bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col text-left
                       transition-all duration-300 ease-in-out hover:scale-105 shadow-sm sm:shadow-md
                       hover:bg-[#36A9CE] hover:shadow-blue-700/30
                       focus:outline-none focus:bg-white focus:ring-2 focus:text-[#36A9CE] focus:shadow-xl
                       group min-h-[180px] sm:min-h-[220px]"
          >
            <div className="mb-3 sm:mb-4">
              <img 
                src={mod.icon} 
                alt={mod.title}
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20"
              />
            </div>
            
            <h3 className="font-semibold text-base sm:text-lg md:text-xl mb-3 sm:mb-4 md:mb-6 text-gray-800 group-hover:text-white transition-colors">
              {mod.title}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-600  transition-colors leading-relaxed">
              {mod.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ModulesSection;