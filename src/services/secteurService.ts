
import type { Secteur } from "../models/secteur";
import apiFetch from "./api";


export async function getSecteurs(): Promise<Secteur[]> {
  const res = await apiFetch<{ data: Secteur[] }>("/references/secteurs");

  return res.data?.data ?? [];
}
