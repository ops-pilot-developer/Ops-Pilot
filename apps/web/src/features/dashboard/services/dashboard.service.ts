import { apiFetch } from "@/lib/api";
import type { DashboardStats } from "../types/dashboard.types";

interface Company {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const companies = await apiFetch<Company[]>("/companies");

  return {
    companies: companies.length,
    employees: 0,
    jobsToday: 0,
    attendance: 0,
  };
}