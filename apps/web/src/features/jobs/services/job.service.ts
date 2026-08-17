import { apiFetch } from "@/lib/api";
import type { Job } from "../types/job.types";

export function getJobs() {
  return apiFetch<Job[]>("/jobs");
}

export function createJob(data: {
  title: string;
  description?: string;
  status?: string;
  scheduledAt?: string;
  companyId: string;
  employeeId?: string;
}) {
  return apiFetch<Job>("/jobs", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateJob(
  id: string,
  data: {
    title?: string;
    description?: string;
    status?: string;
    scheduledAt?: string;
    companyId?: string;
    employeeId?: string;
  },
) {
  return apiFetch<Job>(`/jobs/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deleteJob(id: string) {
  return apiFetch<{ id: string }>(`/jobs/${id}`, {
    method: "DELETE",
  });
}