import type { CanauxVente } from "../models/canauxVente";
import apiFetch from "./api";

export async function getTypeAbonnements(): Promise<CanauxVente[]> {
  const res = await apiFetch<{ data: CanauxVente[] }>("/references/canaux-vente");

  return res.data?.data ?? [];
}
