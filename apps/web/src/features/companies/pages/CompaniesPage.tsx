"use client";

import { useEffect, useState } from "react";

import { createCompany, getCompanies } from "../services/company.service";
import type { Company } from "../types/company.types";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  async function loadCompanies() {
    try {
      setError(null);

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

  useEffect(() => {
    loadCompanies();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Company name is required");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await createCompany({
        name: name.trim(),
        email: email.trim() || undefined,
        phone: phone.trim() || undefined,
      });

      setName("");
      setEmail("");
      setPhone("");
      setShowForm(false);

      await loadCompanies();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create company",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="text-lg font-medium text-slate-900">
        Loading Companies...
      </div>
    );
  }

  return (
    <div className="text-slate-900">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Companies
          </h1>

          <p className="mt-2 text-slate-700">
            Manage your registered companies.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          {showForm ? "Cancel" : "+ Add Company"}
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {showForm && (
        <div className="mb-8 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-slate-900">
            Add Company
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-900">
                Company Name *
              </label>

              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. OpsPilot Solutions"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-900">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="company@example.com"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-900">
                Phone
              </label>

              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="03000000000"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Company"}
            </button>
          </form>
        </div>
      )}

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

        {companies.length === 0 && (
          <div className="p-8 text-center text-slate-600">
            No companies found.
          </div>
        )}
      </div>
    </div>
  );
}