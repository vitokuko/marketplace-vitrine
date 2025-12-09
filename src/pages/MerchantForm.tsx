import React, { useEffect, useState } from "react";
import InputField from "../components/ui/input/InputField";
import Button from "../components/ui/button/Button";
import DocumentIcon from "../assets/icons/f7_doc-person-fill.svg";
import SelectField from "../components/ui/select/SelectField";
import TextAreaField from "../components/ui/textArea/TextAreaField";
import WhatsAppHelp from "../components/sections/WhatsAppHelp";
import ProgressStepper from "../components/ui/ProgressStepper";

import type { Secteur } from "../models/secteur";
import { getSecteurs } from "../services/secteurService";
import { getTypeAbonnements } from "../services/typeAbonnementService";
import type { TypeAbonnement } from "../models/typeAbonnement";
import { createDemande } from "../services/demandeService";

import WaveIcon from "../assets/icons/wave.png";
import OrangeMoneyIcon from "../assets/icons/om.png";
import YassIcon from "../assets/icons/yas.png";
import InfoSection from "../components/sections/InfoSection";
import { QRCodeCanvas } from "qrcode.react";
import MerchantLogo from "../assets/merchant.jpg";
import { useLocation } from "react-router-dom";

interface Errors {
  [key: string]: string;
}

const MerchantForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [secteurs, setSecteurs] = useState<Secteur[]>([]);
  const [typeAbonn, setTypeAbonn] = useState<TypeAbonnement[]>([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  
  const [formData, setFormData] = useState({
    nomResponsable: "",
    telephone: "",
    email: "",
    adresseResidence: "", 
    nomBoutique: "", 
    localisationBoutique: "", 
    secteurActiviteId: "", 
    descriptionActivite: "", 
    salesChannels: [] as string[],
    paymentMethods: [] as string[],
    typeAbonnementId: "", 
    accepteCGU: false, 
  });

  const channelMap: Record<string, string> = {
    Whatsapp: "WHATSAPP",
    Instagram: "INSTAGRAM",
    Facebook: "FACEBOOK",
    "Boutique physique": "BOUTIQUE_PHYSIQUE",
    Marketplace: "MARKETPLACE",
    TIKTOK: "TIKTOK",
    Autres: "AUTRES",
  };
  const paymentOptions = [
    { label: "Orange Money", value: "ORANGE_MONEY", icon: OrangeMoneyIcon },
    { label: "Wave", value: "WAVE", icon: WaveIcon },
    { label: "Yas Money", value: "YAS", icon: YassIcon },
  ];

  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [secteursData, typeAbonnData] = await Promise.all([
          getSecteurs(),
          getTypeAbonnements(),
        ]);
        setSecteurs(secteursData);
        setTypeAbonn(typeAbonnData);

        const params = new URLSearchParams(location.search);
        const abonnementId = params.get("abonnementId");
        if (abonnementId) {
          setFormData((prev) => ({
            ...prev,
            typeAbonnementId: abonnementId,
          }));
        }
      } catch (err) {
       // console.error("Erreur de récupération des données :", err);
        setAlert({
          type: "error",
          message:
            "Erreur lors du chargement des secteurs ou types d'abonnement.",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [location.search]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleToggleArray = (
    key: "salesChannels" | "paymentMethods",
    value: string
  ) => {
    setFormData((prev) => {
      const array = prev[key];
      const exists = array.includes(value);
      return {
        ...prev,
        [key]: exists ? array.filter((v) => v !== value) : [...array, value],
      };
    });
  };

  const validate = (currentStep: number): boolean => {
    const newErrors: Errors = {};
    if (currentStep === 1) {
      if (!formData.nomResponsable.trim())
        newErrors.nomResponsable = "Nom requis";
      if (!formData.telephone.trim()) newErrors.telephone = "Téléphone requis";
      if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Email invalide";
      if (!formData.nomBoutique.trim())
        newErrors.nomBoutique = "Nom de la boutique requis"; 
      if (!formData.secteurActiviteId)
        newErrors.secteurActiviteId = "Secteur requis"; 
      if (!formData.typeAbonnementId)
        newErrors.typeAbonnementId = "Type d’abonnement requis"; 
      if (!formData.accepteCGU)
        newErrors.accepteCGU = "Vous devez accepter les CGU"; 
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validate(step)) {
      setStep((prevStep) => prevStep + 1);
    }
  };

  const handlePrevStep = () => {
    setStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.accepteCGU) {
      setAlert({
        type: "error",
        message: "Vous devez accepter les conditions générales d'utilisation.",
      });
      return;
    }

    setSubmitting(true);

    const payload = {
      nomResponsable: formData.nomResponsable,
      telephone: formData.telephone,
      email: formData.email,
      adresseResidence: formData.adresseResidence,
      nomBoutique: formData.nomBoutique,
      localisationBoutique: formData.localisationBoutique,
      descriptionActivite: formData.descriptionActivite,
      secteurActiviteId: formData.secteurActiviteId,
      typeAbonnementId: formData.typeAbonnementId,
      canauxVente: formData.salesChannels,
      moyensPaiement: formData.paymentMethods,
      accepteCGU: formData.accepteCGU,
    };

    //console.log("📤 Payload envoyé au backend:", payload);

    try {
      const response = await createDemande(payload);
    //  console.log("📥 Réponse du backend:", response);

      if (response.success) {
        setAlert({
          type: "success",
          message:
            response.message ||
            "Votre demande de paiement a été bien prise en compte !",
        });
        setFormData({
          nomResponsable: "",
          telephone: "",
          email: "",
          adresseResidence: "",
          nomBoutique: "",
          localisationBoutique: "",
          descriptionActivite: "",
          secteurActiviteId: "",
          typeAbonnementId: "",
          salesChannels: [],
          paymentMethods: [],
          accepteCGU: false,
        });
        setStep(1);
        setErrors({});
      } else {
        setAlert({
          type: "error",
          message: response.error || "Erreur lors de l'envoi de la demande.",
        });
      }
    } catch (err) {
      //console.error("❌ Erreur lors de l'appel API:", err);
      setAlert({
        type: "error",
        message: "Erreur lors de l'envoi de la demande. Veuillez réessayer.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const renderPaymentInstructions = () => {
    const selectedMethod = formData.paymentMethods[0];
    const selectedSub = typeAbonn.find(
      (sub) => String(sub.id) === formData.typeAbonnementId
    );
    const amount = selectedSub?.prixMensuel || "15 000";
    const merchantNumber = "+221 77 123 45 67";

    if (!selectedMethod) return null;

    const instructionsWave = (
      <div className="bg-[#E0F7FA] p-4 sm:p-6 rounded-lg shadow-inner border border-blue-100">
     
        <h3 className="text-base font-bold text-[#0077B6] flex items-center mb-4">
          <span className="w-5 h-5 mr-2 flex items-center justify-center bg-[#0077B6] text-white text-xs rounded-full">
            i
          </span>
          Instructions de paiement
        </h3>

        <div className="flex flex-col sm:flex-row-reverse sm:justify-between sm:items-start">
          <div className="flex justify-center sm:justify-end mt-3 sm:mt-0 items-start flex-shrink-0">
            <div className="p-2 bg-white border border-gray-300 rounded-lg shadow-sm">
              <QRCodeCanvas
                value={merchantNumber}
                size={110}
                bgColor="#ffffff"
                fgColor="#000000"
                includeMargin={true}
                imageSettings={{
                  src: WaveIcon,
                  height: 22,
                  width: 22,
                  excavate: true,
                }}
              />
            </div>
          </div>
          <ol className="list-decimal list-outside pl-4 space-y-3 text-gray-800">
            <li>
              Ouvrez l'application <b className="text-black">Wave</b> sur votre
              téléphone
            </li>
            <li>
              Sélectionnez "<b>Envoyer de l'argent</b>"
            </li>
            <li>
              Scannez ce QR code ou entrez le numéro :{" "}
              <span className="font-bold text-[#0077B6]">{merchantNumber}</span>
            </li>
            <li>
              Montant : <span className="font-bold">{amount} FCFA</span>
            </li>
            <li>
              Ajoutez une note :{" "}
              <span className="font-bold">"Abonnement Pap's Market"</span>
            </li>
            <li>Confirmez le paiement</li>
          </ol>
        </div>
      </div>
    );

    const instructionsOrangeMoney = (
      <div className="bg-[#E0F7FA] p-4 sm:p-6 rounded-lg shadow-inner border border-orange-100">
        <h3 className="text-base font-bold text-[#389EBF] flex items-center mb-4">
          <span className="w-5 h-5 mr-2 flex items-center justify-center bg-[#389EBF] text-white text-xs rounded-full">
            i
          </span>
          Instructions de paiement
        </h3>
        <ol className="space-y-3 list-decimal list-outside text-gray-800 pl-4">
          <li>Composez **#144\#** sur votre téléphone</li>
          <li>Sélectionnez "**Payer marchand**" ou "**Transfert**"</li>
          <li>
            Entrez le numéro marchand :{" "}
            <span className="font-bold text-[#389EBF]">{merchantNumber}</span>
          </li>
          <li>
            Montant : <span className="font-bold">{amount} FCFA</span>
          </li>
          <li>Confirmez avec votre code PIN</li>
          <li>
            Gardez le SMS de confirmation et cliquez sur "**Valider le
            paiement**" ci-dessous
          </li>
        </ol>
      </div>
    );

    const instructionsYasMoney = (
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-inner border border-yellow-100">
        <h3 className="text-base font-bold text-yellow-600 flex items-center mb-4">
          <span className="w-5 h-5 mr-2 flex items-center justify-center bg-yellow-600 text-white text-xs rounded-full">
            i
          </span>
          Instructions de paiement
        </h3>
        <p className="text-gray-700">
          Les instructions pour Yas Money seront disponibles après validation.
          Veuillez cliquer sur **Valider le paiement** pour soumettre votre
          demande.
        </p>
      </div>
    );

    switch (selectedMethod) {
      case "WAVE":
        return instructionsWave;
      case "ORANGE_MONEY":
        return instructionsOrangeMoney;
      case "YAS":
        return instructionsYasMoney;
      default:
        return null;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <h2 className="col-span-1 md:col-span-2 flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-2 rounded">
              <img src={DocumentIcon} alt="document" className="w-6 h-6 mr-2" />
              Informations personnelles
            </h2>
            <InputField
              label="Nom et prénom du responsable"
              name="nomResponsable"
              value={formData.nomResponsable}
              onChange={handleChange}
              placeholder="Entrer votre nom et prénom"
              required
              error={errors.nomResponsable}
            />
            <InputField
              label="Numéro de téléphone (WhatsApp)"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="Entrer votre numéro de téléphone"
              required
              error={errors.telephone}
            />
            <InputField
              label="Adresse e-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Entrer votre adresse e-mail"
              error={errors.email}
            />
            <InputField
              label="Adresse de résidence"
              name="adresseResidence"
              value={formData.adresseResidence}
              onChange={handleChange}
              placeholder="Entrer votre adresse de résidence"
            />
            <div className="col-span-1 md:col-span-2">
              <h2 className="flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-2 rounded">
                <img
                  src={DocumentIcon}
                  alt="document"
                  className="w-6 h-6 mr-2"
                />
                Informations sur l’activité
              </h2>
            </div>
            <InputField
              label="Nom de la boutique"
              name="nomBoutique"
              value={formData.nomBoutique}
              onChange={handleChange}
              placeholder="Entrer le nom de la boutique"
              required
              error={errors.nomBoutique}
            />
            <InputField
              label="Localisation de la boutique"
              name="localisationBoutique"
              value={formData.localisationBoutique}
              onChange={handleChange}
              placeholder="Entrer la localisation"
            />
            <SelectField
              label="Secteur d’activité"
              name="secteurActiviteId"
              value={formData.secteurActiviteId}
              onChange={handleChange}
              required
              options={
                loading
                  ? [{ value: "", label: "Chargement..." }]
                  : secteurs.map((s) => ({
                      value: String(s.id ?? ""),
                      label: s.nom ?? "Sans nom",
                    }))
              }
              error={errors.secteurActiviteId}
            />
            <div className="col-span-1 md:col-span-2">
              <TextAreaField
                label="Description"
                name="descriptionActivite"
                value={formData.descriptionActivite}
                onChange={handleChange}
                placeholder="Entrez une petite description de votre secteur d'activité"
                rows={5}
              />
            </div>
            <div className="col-span-1 md:col-span-2">
              <h2 className="flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-2 rounded">
                <img
                  src={DocumentIcon}
                  alt="document"
                  className="w-6 h-6 mr-2"
                />
                Canaux de vente
              </h2>
              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  "Whatsapp",
                  "Instagram",
                  "Facebook",
                  "Boutique physique",
                  "Marketplace",
                  "TIKTOK",
                  "Autres",
                ].map((channel) => {
                  const mappedChannel = channelMap[channel];
                  return (
                    <label
                      key={channel}
                      className={`flex items-center gap-2 p-3 bg-gray-100 rounded-md cursor-pointer hover:bg-[#389EBF] hover:text-white transition-colors text-sm ${
                        formData.salesChannels.includes(mappedChannel!)
                          ? "bg-[#389EBF] text-white"
                          : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.salesChannels.includes(
                          mappedChannel!
                        )}
                        onChange={() =>
                          handleToggleArray("salesChannels", mappedChannel!)
                        }
                        className="w-4 h-4 text-[#389EBF]"
                      />
                      <span>{channel}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="col-span-1 md:col-span-2">
              <h2 className="flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-2 rounded">
                <img
                  src={DocumentIcon}
                  alt="document"
                  className="w-6 h-6 mr-2"
                />
                Abonnement
              </h2>
              <SelectField
                label="Type d’abonnement"
                name="typeAbonnementId"
                value={formData.typeAbonnementId}
                onChange={handleChange}
                required
                options={
                  loading
                    ? [{ value: "", label: "Chargement..." }]
                    : typeAbonn.map((s) => ({
                        value: String(s.id ?? ""),
                        label: s.nom ?? "Sans nom",
                        description: s.description ?? "",
                      }))
                }
                error={errors.typeAbonnementId}
              />
            </div>

            <div className="col-span-1 md:col-span-2 flex items-start gap-2 mt-4">
              <input
                type="checkbox"
                name="accepteCGU"
                checked={formData.accepteCGU}
                onChange={handleChange}
                className="mt-1"
              />
              <div className="flex flex-col">
                <span className="text-sm">
                  J’accepte les conditions générales d’utilisation Pap’sMarket
                </span>
                {errors.accepteCGU && (
                  <span className="text-red-500 text-xs mt-1">
                    {errors.accepteCGU}
                  </span>
                )}
              </div>
            </div>
            <div className="col-span-1 md:col-span-2">
              <InfoSection />
            </div>

            <div className="col-span-1 md:col-span-2 flex justify-end mt-8">
              <Button
                label="Suivant"
                onClick={handleNextStep}
                variant="primary"
                icon="right"
              />
            </div>
          </form>
        );
      case 2: {
        const selectedSecteur = secteurs.find(
          (s) => String(s.id) === formData.secteurActiviteId
        )?.nom;
        const selectedSubscription = typeAbonn.find(
          (s) => String(s.id) === formData.typeAbonnementId
        );

        return (
          <>
            <h2 className="flex items-center text-lg font-semibold text-[#262F5A] bg-gray-100 p-4 rounded-t-md border-b border-gray-200">
              Récapitulatif de votre demande
            </h2>
            <div className="max-w-[1500px] mx-auto w-full mt-0 p-6 sm:p-8 bg-white border border-t-0 border-gray-200 rounded-b-xl shadow-md">
              <div className="mb-10 p-6 border border-gray-200 rounded-xl">
                <h3 className="text-lg font-medium text-[#262F5A] mb-4 pb-2 text-left border-b border-gray-200">
                  Informations personnelles
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 sm:gap-x-10">
                  {/* Nom et prénom */}
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">
                      Nom et prénom:
                    </span>
                    <span className="text-base text-[#2C3E50] font-medium break-words">
                      {formData.nomResponsable}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Téléphone:</span>
                    <span className="text-base text-[#2C3E50] font-medium">
                      {formData.telephone}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">
                      Adresse de résidence:
                    </span>
                    <span className="text-base text-[#2C3E50] font-medium break-words">
                      {formData.adresseResidence || "Non spécifié"}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Email:</span>
                    <span className="text-base text-[#2C3E50] font-medium break-words">
                      {formData.email || "Non spécifié"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-10 p-6 border border-gray-200 rounded-xl">
                <h3 className="text-lg font-medium text-[#262F5A] mb-4 pb-2 text-left border-b border-gray-200">
                  Informations boutique
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 sm:gap-x-10">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">
                      Nom de la boutique:
                    </span>
                    <span className="text-base text-[#2C3E50] font-medium">
                      {formData.nomBoutique}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Localisation:</span>
                    <span className="text-base text-[#2C3E50] font-medium break-words">
                      {formData.localisationBoutique || "Non spécifié"}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">
                      Secteur d'activité:
                    </span>
                    <span className="text-base text-[#2C3E50] font-medium">
                      {selectedSecteur || "Non spécifié"}
                    </span>
                  </div>

                  <div className="flex flex-col lg:col-span-1">
                    <span className="text-sm text-gray-500">
                      Canaux de vente:
                    </span>
                    <span className="text-base text-[#2C3E50] font-medium break-words">
                      {formData.salesChannels.length > 0
                        ? formData.salesChannels
                            .map(
                              (v) =>
                                Object.keys(channelMap).find(
                                  (k) => channelMap[k] === v
                                ) || v
                            )
                            .join(", ")
                        : "Non spécifié"}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col sm:col-span-2 lg:col-span-4">
                    <span className="text-sm text-gray-500">Description:</span>
                    <span className="text-base text-[#2C3E50] font-medium break-words">
                      {formData.descriptionActivite || "Non spécifié"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Abonnement sélectionné */}
              <div className="bg-[#389EBF] p-6 rounded-xl shadow-lg text-left">
                <h3 className="font-bold text-white mb-2 text-lg">
                  Abonnement sélectionné
                </h3>
                <div className="mt-2">
                  <span className="text-lg text-white font-bold block">
                    {selectedSubscription?.nom || "Non spécifié"}
                  </span>
                  <span className="text-sm text-gray-100 mt-1 block">
                    {selectedSubscription?.description ||
                      "Pas de description disponible."}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8 gap-4 flex-col sm:flex-row">
              <Button
                label="Retour au formulaire"
                onClick={handlePrevStep}
                type="button"
                variant="secondary"
                icon="left"
              />
              <Button
                label="Procéder au paiement"
                onClick={handleNextStep}
                variant="primary"
                icon="right"
              />
            </div>
          </>
        );
      }
      case 3: {
        const selectedSub = typeAbonn.find(
          (sub) => String(sub.id) === formData.typeAbonnementId
        );

        return (
          <form onSubmit={handleSubmit}>
            <h2 className="flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-4 rounded-t-md border-b border-gray-200">
              Finaliser votre paiement
            </h2>
            <div className="p-4 sm:p-6 bg-white border border-t-0 border-gray-200 rounded-b-md shadow-sm">
              {/* Résumé du Paiement */}
              <div className="p-4 border rounded-md mb-8 bg-gray-50">
                <h3 className="font-bold text-gray-700 mb-3">
                  Résumé de la demande
                </h3>
                <div className="flex justify-between mt-2 text-gray-600">
                  <span>
                    {selectedSub?.nom || "Abonnement non sélectionné"}
                  </span>
                  <span className="font-medium">
                    {selectedSub?.prixMensuel
                      ? `${selectedSub.prixMensuel} FCFA/mois`
                      : "0 FCFA"}
                  </span>
                </div>
                <div className="flex justify-between mt-2 text-gray-600">
                  <span>Frais d'activation</span>
                  <span className="text-green-600 font-medium">Gratuit</span>
                </div>
                <div className="h-px bg-gray-300 my-4" />
                <div className="flex justify-between font-bold text-lg text-gray-800">
                  <span>Total à payer</span>
                  <span>
                    {selectedSub?.prixMensuel
                      ? `${selectedSub.prixMensuel} FCFA`
                      : "0 FCFA"}
                  </span>
                </div>
              </div>

              {/* Choix du Moyen de paiement (Cartes) */}
              <h3 className="font-bold text-gray-700 mb-4">
                Sélectionnez votre mode de paiement
              </h3>
              {/* Ajustement: flex-col sur mobile, puis flex-row/flex-wrap sur sm */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
                {paymentOptions.map((pm) => {
                  const isSelected = formData.paymentMethods[0] === pm.value;
                  const cardClasses = `flex items-center p-3 sm:p-4 border rounded-lg cursor-pointer transition-all w-full sm:min-w-[180px] ${
                    isSelected
                      ? "border-[#389EBF] ring-2 ring-[#389EBF] bg-[#F0F8FF]" // Bleu clair pour sélection
                      : "border-gray-200 hover:border-gray-400"
                  }`;
                  return (
                    <label key={pm.value} className={cardClasses}>
                      <input
                        type="radio"
                        name="selectedPaymentMethod"
                        value={pm.value}
                        checked={isSelected}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            paymentMethods: [pm.value],
                          })
                        }
                        className="hidden" // Masque le radio button natif
                      />
                      <div className="flex items-center gap-3 w-full">
                        <span
                          className={`w-5 h-5 border rounded-full flex items-center justify-center flex-shrink-0 ${
                            isSelected
                              ? "bg-[#389EBF] border-[#389EBF]"
                              : "border-gray-400"
                          }`}
                        >
                          {isSelected && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="3"
                                d="M5 13l4 4L19 7"
                              ></path>
                            </svg>
                          )}
                        </span>
                        <img
                          src={pm.icon}
                          alt={pm.label}
                          className="w-7 h-7 object-contain"
                        />
                        <span className="text-base font-semibold text-gray-800">
                          {pm.label} {pm.label === "Orange Money" && "(144#)"}{" "}
                          {pm.label === "Wave"}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Instructions de paiement */}
              {renderPaymentInstructions()}
            </div>

            <div className="flex justify-between mt-8 gap-4 flex-col sm:flex-row">
              <Button
                label="Retour à l'étape précédente"
                onClick={handlePrevStep}
                type="button"
                variant="secondary"
                icon="left"
              />
              <Button
                label={
                  submitting ? "Paiement en cours..." : "Valider le paiement"
                }
                type="submit"
                variant="primary"
                icon="right"
                disabled={submitting || !formData.paymentMethods.length} // Désactiver si pas de méthode sélectionnée
              />
            </div>
          </form>
        );
      }
      default:
        return null;
    }
  };

  return (
    <>
      <section className="relative isolate overflow-hidden px-4 sm:px-6 py-8 sm:py-16 lg:px-8">
        {/* Fond décoratif avec image */}
        <div className="absolute inset-0 -z-10">
          <img
            src={MerchantLogo}
            alt="Fond décoratif"
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => (window.location.href = "/")}
          />
        </div>

        <div className="mx-auto max-w-2xl lg:max-w-4xl text-center">
          <figure className="mt-6 sm:mt-10">
            <div
              className="flex items-center justify-center p-3 sm:p-4 gap-2 sm:gap-3 mx-auto max-w-lg cursor-pointer"
              onClick={() => (window.location.href = "/")}
            >
              <p className="text-lg font-semibold sm:text-2xl text-white">
                Formulaire de Demande Commerçant
              </p>
            </div>
          </figure>
        </div>
      </section>

      <section>
        <div className="max-w-4xl mx-auto mt-8 px-4 sm:px-6">
          <WhatsAppHelp
            phoneNumber="221773629676"
            message="Bonjour, j'ai besoin d'aide pour remplir le formulaire de demande commerçant."
          />
        </div>
      </section>

      {/* Conteneur principal du formulaire : rendu responsif */}
      <div className="min-h-32 bg-gray-50 py-10 px-4 sm:px-6">
        <div className="max-w-xl lg:max-w-4xl mx-auto bg-white shadow-md rounded-[10px] p-4 sm:p-8">
          {alert && (
            <div
              className={`p-4 mb-4 rounded ${
                alert.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {alert.message}
            </div>
          )}
          <ProgressStepper currentStep={step} />
          {renderStep()}
        </div>
      </div>
    </>
  );
};

export default MerchantForm;
