import {
  CheckBadgeIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/solid';
import { useNavigate } from 'react-router-dom';

const PricingSection = () => {
  const navigate = useNavigate();
  const plans = [
    {
      name: "Standard",
      price: "10.000",
      description: "Pour débuter simplement",
      features: [
        "Accès aux fonctionnalités essentielles",
        "Gestion des transactions et clients",
        "Support par e-mail"
      ],
      highlight: false
    },
    {
      name: "Pro",
      price: "20.000",
      description: "Pour les pros qui veulent aller plus loin",
      features: [
        "Toutes les fonctions du Basique",
        "Messages automatiques aux clients",
        "Historique avancé des transactions"
      ],
      highlight: true
    },
    {
      name: "Premium",
      price: "40.000",
      description: "Pour maximiser vos performances",
      features: [
        "Toutes les fonctions du Pro",
        "Accès multi-utilisateurs (vendeur, livreur...)",
        "Tableau de bord analytique"
      ],
      highlight: false
    }
  ];

  const handleStartNowClick = () => {
    navigate('/formulaire');
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#262F5A] mb-4">
            Nos formules d'abonnement
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trouvez l'offre Pap’s Market adaptée à vos besoins, avec des outils performants et un tarif transparent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl shadow-lg p-10 flex flex-col h-full transition-all duration-300 ${
                plan.highlight
                  ? 'bg-[#36A9CE] text-white scale-110 min-h-[540px] z-10'
                  : 'bg-white text-gray-900 min-h-[400px]'
              }`}
              style={plan.highlight ? { boxShadow: '0 12px 40px 0 #36A9CE33' } : {}}
            >
              <div className="flex items-center mb-6">
                <h3
                  className={`text-2xl font-bold ml-3 ${
                    plan.highlight ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {plan.name}
                </h3>
              </div>

              <div className="mb-4">
                <span
                  className={`text-3xl font-extrabold ${
                    plan.highlight ? 'text-white' : 'text-[#262F5A]'
                  }`}
                >
                  {plan.price}
                </span>
                <span className={plan.highlight ? 'text-white/80' : 'text-gray-500'}>
                  /mois
                </span>
              </div>

              <p className={plan.highlight ? 'text-white' : 'text-gray-600'}>
                {plan.description}
              </p>

              <ul className="mt-6 mb-8 space-y-4 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start ml-[20px]">
                    <CheckBadgeIcon
                      className={`w-6 h-6 mr-3 mt-[2px] ${
                        plan.highlight ? 'text-white' : 'text-black'
                      }`}
                    />
                    <span
                      className={`text-left ${
                        plan.highlight ? 'text-white' : 'text-gray-800'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleStartNowClick}
                className={`flex items-center justify-center font-medium py-3 px-6 rounded-full transition ${
                  plan.highlight
                    ? 'bg-white text-[#262F5A] hover:bg-gray-100'
                    : 'bg-[#36A9CE] text-white hover:bg-[#2c89a7]'
                }`}
              >
                Démarrer maintenant
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
