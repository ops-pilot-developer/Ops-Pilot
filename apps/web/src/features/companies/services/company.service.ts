import { apiFetch } from "@/lib/api";
import type { Company } from "../types/company.types";

export function getCompanies() {
  return apiFetch<Company[]>("/companies");
}