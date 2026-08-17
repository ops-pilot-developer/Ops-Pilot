import { apiFetch } from "@/lib/api";
import type { Attendance } from "../types/attendance.types";

export function getAttendance() {
  return apiFetch<Attendance[]>("/attendance");
}

export function createAttendance(data: {
  date: string;
  status?: string;
  checkIn?: string;
  checkOut?: string;
  companyId: string;
  employeeId: string;
}) {
  return apiFetch<Attendance>("/attendance", {
    method: "POST",
    body: JSON.stringify(data),
  });
}