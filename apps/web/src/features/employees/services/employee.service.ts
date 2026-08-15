import { apiFetch } from "@/lib/api";
import type { Employee } from "../types/employee.types";

export function getEmployees() {
  return apiFetch<Employee[]>("/employees");
}

export function createEmployee(data: {
  name: string;
  email?: string;
  phone?: string;
  position?: string;
  companyId: string;
}) {
  return apiFetch<Employee>("/employees", {
    method: "POST",
    body: JSON.stringify(data),
  });
}