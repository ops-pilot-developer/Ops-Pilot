import { apiFetch } from "@/lib/api";
import type { Company } from "../types/company.types";

export function getCompanies() {
  return apiFetch<Company[]>("/companies");
}

export function createCompany(data: {
  name: string;
  email?: string;
  phone?: string;
}) {
  return apiFetch<Company>("/companies", {
    method: "POST",
    body: JSON.stringify(data),
  });
}