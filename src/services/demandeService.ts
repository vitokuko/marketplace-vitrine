import { apiFetch, type ApiResponse } from "./api";

export interface DemandePayload {
  nomResponsable?: string;
  email?: string;
  telephone?: string;
  adresseResidence?: string;    
  nomBoutique?: string;
  localisationBoutique?: string;  
  descriptionActivite?: string;   
  accepteCGU?: boolean;
  utilisateurId?: string;
  secteurActiviteId?: string;
  typeAbonnementId?: string;
  boutiqueId?: string;           
  pieceIdentite?: string;         
  revenuMensuel?: number;         
  nombreEmployes?: number;       
  canauxVente?: string[];        
}

export async function createDemande(
  data: DemandePayload
): Promise<ApiResponse<any>> {
  return apiFetch<any>("/demandes/create", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
