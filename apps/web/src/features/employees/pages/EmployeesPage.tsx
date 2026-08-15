"use client";

import { useEffect, useState } from "react";

import { getCompanies } from "@/features/companies/services/company.service";
import type { Company } from "@/features/companies/types/company.types";

import {
  createEmployee,
  getEmployees,
} from "../services/employee.service";
import type { Employee } from "../types/employee.types";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [companyId, setCompanyId] = useState("");

  async function loadData() {
    try {
      setLoading(true);

      const [employeeData, companyData] = await Promise.all([
        getEmployees(),
        getCompanies(),
      ]);

      setEmployees(employeeData);
      setCompanies(companyData);

      if (!companyId && companyData.length > 0) {
        setCompanyId(companyData[0].id);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load employees",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Employee name is required.");
      return;
    }

    if (!companyId) {
      setError("Please select a company.");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await createEmployee({
        name: name.trim(),
        email: email.trim() || undefined,
        phone: phone.trim() || undefined,
        position: position.trim() || undefined,
        companyId,
      });

      setName("");
      setEmail("");
      setPhone("");
      setPosition("");

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create employee",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="text-lg font-medium text-slate-900">
        Loading Employees...
      </div>
    );
  }

  return (
    <div className="text-slate-900">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Employees
        </h1>

        <p className="mt-2 text-slate-700">
          Manage your employees and their company assignments.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="mb-8 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold text-slate-900">
          Add Employee
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-2"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Employee name"
            className="rounded-lg border px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="rounded-lg border px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="rounded-lg border px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="Position"
            className="rounded-lg border px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="rounded-lg border bg-white px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Company</option>

            {companies.map((company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Add Employee"}
          </button>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                Employee
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Position
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Company
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Email
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Phone
              </th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="border-t border-slate-200"
              >
                <td className="px-6 py-4 font-medium">
                  {employee.name}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {employee.position ?? "-"}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {employee.company?.name ?? "-"}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {employee.email ?? "-"}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {employee.phone ?? "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && (
          <div className="p-8 text-center text-slate-600">
            No employees found.
          </div>
        )}
      </div>
    </div>
  );
}