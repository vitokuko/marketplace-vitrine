import type { TypeAbonnement } from "../models/typeAbonnement";
import apiFetch from "./api";


export async function getTypeAbonnements(): Promise<TypeAbonnement[]> {
  const res = await apiFetch<{ data: TypeAbonnement[] }>("/references/types-abonnement");

  return res.data?.data ?? [];
}
