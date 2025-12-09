import React from 'react';
import logoAlpha from '../../assets/icons/alpha.png';

const NosPartenaires: React.FC = () => {
  const partners = [
    { name: 'ALPHA TECH' },
    { name: 'ALPHA TECH' },
    { name: 'ALPHA TECH' },
    { name: 'ALPHA TECH' },
    { name: 'ALPHA TECH' },
  ];

  return (
    <section className="py-20 text-center bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#364468] mb-2">Nos partenaires</h2>
        <p className="text-lg text-[#6c757d] mb-12">
          Ils nous font confiance
          <br />
          Des commerçants et entreprises locales qui grandissent avec Pap's Market.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="relative w-40 h-40 rounded-full flex items-center justify-center
                              bg-gradient-to-br from-[#E6F3FB] to-[#B3DCEF] shadow-lg
                              overflow-hidden transition-all duration-300 ease-in-out
                              hover:scale-105 hover:shadow-xl cursor-pointer">

                <img
                  src={logoAlpha}
                  alt={`${partner.name} logo`}
                  className="w-3/4 h-3/4 object-contain z-10"
                />

                <div className="absolute inset-0 bg-white opacity-0 hover:opacity-80 transition-opacity duration-300 rounded-full z-20"></div>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#364468]">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NosPartenaires;