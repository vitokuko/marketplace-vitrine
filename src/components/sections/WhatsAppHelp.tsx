import React from "react";
import IconChat from "../../assets/icons/et_chat.svg";
import IconWhatSApp from "../../assets/icons/icon_whatsapp.svg";

interface WhatsAppHelpProps {
  phoneNumber: string; 
  message?: string; 
}

const WhatsAppHelp: React.FC<WhatsAppHelpProps> = ({
  phoneNumber,
  message,
}) => {
  const whatsappUrl = `https://wa.me/${phoneNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

  return (
    <div className="w-full bg-[#389EBF1A] border border-[#389EBF]/20 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between shadow-sm border-l-4 border-l-[#389EBF] gap-4">
      <div className="flex items-start space-x-3">
        <img src={IconChat} alt="chat" className="w-7 h-7 mt-1" />
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          <span className="font-semibold text-gray-900">
            Besoin d'aide pour remplir ce formulaire ?
          </span>{" "}
          <span className="text-gray-600">
            Si vous avez des difficultés ou besoin d’assistance, contactez-nous directement sur WhatsApp.
          </span>
        </p>
      </div>

      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <img
          src={IconWhatSApp}
          className="mt-3 md:mt-0 flex items-center  hover:bg-[#1EBE5D] text-white font-medium  rounded-md shadow transition"
        />
      </a>
    </div>
  );
};

export default WhatsAppHelp;
