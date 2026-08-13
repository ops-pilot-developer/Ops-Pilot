"use client";

import { useEffect, useState } from "react";

import { getCompanies } from "../services/company.service";
import type { Company } from "../types/company.types";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCompanies() {
      try {
        const data = await getCompanies();
        setCompanies(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load companies",
        );
      } finally {
        setLoading(false);
      }
    }

    loadCompanies();
  }, []);

  if (loading) {
    return <div className="text-lg font-medium">Loading Companies...</div>;
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Companies
        </h1>

        <p className="mt-2 text-slate-600">
          Manage your registered companies.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-slate-900">
  <thead className="bg-slate-100">
    <tr>
      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
        Company
      </th>

      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
        Email
      </th>

      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
        Phone
      </th>
    </tr>
  </thead>

  <tbody>
    {companies.map((company) => (
      <tr
        key={company.id}
        className="border-t border-slate-200"
      >
        <td className="px-6 py-4 font-medium text-slate-900">
          {company.name}
        </td>

        <td className="px-6 py-4 text-slate-700">
          {company.email ?? "-"}
        </td>

        <td className="px-6 py-4 text-slate-700">
          {company.phone ?? "-"}
        </td>
      </tr>
    ))}
  </tbody>
</table>
      </div>
    </div>
  );
}