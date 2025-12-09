import DeviceMobile from '../../assets/icons/icons-1.svg';
import ShoppingCart from '../../assets/icons/icons-2.svg';
import ChartBar from '../../assets/icons/icons-3.svg';
import ChatBubble from '../../assets/icons/icons-4.svg';
import Search from '../../assets/icons/icons-5.svg';
import Users from '../../assets/icons/icons-6.svg';

const FeaturesSection = () => {

  const features = [
    {
      title: "Interface simple et intuitive",
      description: "Naviguez facilement, même sans compétences techniques.",
      iconSrc: DeviceMobile,
    },
    {
      title: "Multi-device",
      description: "Accédez à votre plateforme partout, sur tous vos appareils.",
      iconSrc: ShoppingCart,
    },
    {
      title: "Historique des transactions",
      description: "Consultez toutes vos ventes et livraisons en un seul endroit.",
      iconSrc: ChartBar,
    },
    {
      title: "Messages automatiques",
      description: "Gagnez du temps en envoyant des réponses instantanées et personnalisées.",
      iconSrc: ChatBubble,
    },
    {
      title: "Recherche rapide",
      description: "Trouvez vos commandes, clients ou produits en quelques secondes.",
      iconSrc: Search,
    },
    {
      title: "Accès multi-utilisateurs",
      description: "Attribuez des rôles spécifiques à vos vendeurs, livreurs et assistants.",
      iconSrc: Users,
    },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 ">
          <h1 className="text-4xl font-bold text-[#262F5A] mb-4">Fonctionnalités clé</h1>
          <p className="text-xl text-gray-600">
            <strong>Pourquoi choisir notre plateforme ?</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl shadow-md p-6 border border-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-blue-700/30 hover:ring-2 hover:ring-blue-700/40 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:shadow-xl bg-white"
              tabIndex={0}
            >
              <div className="mb-4 flex justify-center items-center">
                <img
                  src={feature.iconSrc}
                  alt={feature.title}
                  className="w-[90px] h-[90px] rounded-full"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
