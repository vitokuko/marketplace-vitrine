import React from 'react';
import { BsCheckCircleFill } from 'react-icons/bs';

interface ProgressStepperProps {
  currentStep: number;
}

const ProgressStepper: React.FC<ProgressStepperProps> = ({ currentStep }) => {
  const steps = [
    { id: 1, name: 'Informations' },
    { id: 2, name: 'Récapitulatif' },
    { id: 3, name: 'Paiement' },
  ];

  return (
    <div className="flex justify-center items-center my-8">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            {currentStep > step.id ? (
              <BsCheckCircleFill className="text-green-700 text-4xl" />
            ) : (
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  currentStep === step.id ? 'bg-[#389EBF] text-white border-[#389EBF]' : 'bg-white text-gray-500 border-gray-300'
                } font-bold`}
              >
                {step.id}
              </div>
            )}
            <span
              className={`mt-2 text-sm ${
                currentStep === step.id ? 'text-[#389EBF] font-semibold' : 'text-gray-500'
              }`}
            >
              {step.name}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className={`h-px mx-2 w-16 transition-colors duration-300 ${
              currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ProgressStepper;