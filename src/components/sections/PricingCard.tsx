import { CheckIcon } from '@heroicons/react/24/solid';
import Button from '../ui/Button';

type Feature = {
  included: boolean;
  text: string;
};

type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: Feature[];
  isPopular: boolean;
};

const PricingCard = ({ name, price, description, features, isPopular }: PricingCardProps) => (
  <div className={`relative rounded-2xl overflow-hidden border ${
    isPopular ? 'border-primary shadow-xl' : 'border-gray-200'
  }`}>
    {isPopular && (
      <div className="absolute top-0 left-0 right-0 bg-primary text-white text-center py-2 text-sm font-bold">
        Le plus populaire
      </div>
    )}
    
    <div className={`p-8 ${isPopular ? 'pt-16' : ''}`}>
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <p className="text-4xl font-bold mb-4">{price}</p>
      <p className="text-gray-600 mb-6">{description}</p>
      
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            {feature.included ? (
              <CheckIcon className="h-5 w-5 text-green-500 mr-2" />
            ) : (
              <span className="inline-block h-5 w-5 text-gray-300 mr-2">✗</span>
            )}
            <span className={feature.included ? "" : "text-gray-400"}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
      
      <Button
        variant={isPopular ? "primary" : "secondary"}
        className="mt-auto"
      >
        Démarrer maintenant
      </Button>
    </div>
  </div>
);

export default PricingCard;