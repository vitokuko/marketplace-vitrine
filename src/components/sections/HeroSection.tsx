import React from "react";
import backgroundIcon from "../../assets/Section-APP.png";

const HeroSection: React.FC = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#262F5A] mb-4">
            Gérez votre activité partout, à tout moment
          </h1>
          <p
            className="text-center text-black font-normal"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "14px",
              lineHeight: "22.4px",
              letterSpacing: "0px",
            }}
          >
            Découvrez Pap's Market depuis votre smartphone ou tablette, où que vous
            soyez.
          </p>
        </div>

        <div
          className="rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col items-center justify-center text-center min-h-[400px]"
          style={{
            backgroundImage: `url(${backgroundIcon})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            borderRadius: "32px",
          }}
        >
    
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              Téléchargez l'application Pap's Market dès maintenant !
            </h2>
            <p className="text-white mb-8 text-sm md:text-base leading-relaxed opacity-90 font-poppins mx-auto max-w-2xl">
              Pap's Market est une plateforme innovante conçue pour faciliter
              les échanges et la gestion des activités commerciales au Sénégal. 
              Son objectif est de créer un lien unique entre vendeurs, livreurs 
              et clients, en centralisant tous les outils nécessaires : suivi des
              transactions, communication instantanée, gestion multi-utilisateurs 
              et accès sécurisé depuis n'importe quel appareil.
            </p>

     
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;