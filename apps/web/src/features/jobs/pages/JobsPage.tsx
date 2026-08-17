"use client";

import { useEffect, useState } from "react";

import {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../services/job.service";

import { getCompanies } from "@/features/companies/services/company.service";
import { getEmployees } from "@/features/employees/services/employee.service";

import type { Job } from "../types/job.types";
import type { Company } from "@/features/companies/types/company.types";
import type { Employee } from "@/features/employees/types/employee.types";

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [scheduledAt, setScheduledAt] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      setError(null);

      const [jobsData, companiesData, employeesData] =
        await Promise.all([
          getJobs(),
          getCompanies(),
          getEmployees(),
        ]);

      setJobs(jobsData);
      setCompanies(companiesData);
      setEmployees(employeesData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load jobs",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingJobId(null);
    setTitle("");
    setDescription("");
    setStatus("PENDING");
    setScheduledAt("");
    setCompanyId("");
    setEmployeeId("");
  }

  async function handleCreateJob(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Job title is required.");
      return;
    }

    if (!companyId) {
      setError("Please select a company.");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await createJob({
        title,
        description: description || undefined,
        status,
        scheduledAt: scheduledAt
          ? new Date(scheduledAt).toISOString()
          : undefined,
        companyId,
        employeeId: employeeId || undefined,
      });

      resetForm();
      setShowForm(false);

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create job",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateJob(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!editingJobId) {
      return;
    }

    if (!title.trim()) {
      setError("Job title is required.");
      return;
    }

    if (!companyId) {
      setError("Please select a company.");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await updateJob(editingJobId, {
        title,
        description: description || undefined,
        status,
        scheduledAt: scheduledAt
          ? new Date(scheduledAt).toISOString()
          : undefined,
        companyId,
        employeeId: employeeId || undefined,
      });

      resetForm();
      setShowForm(false);

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update job",
      );
    } finally {
      setSaving(false);
    }
  }

  function startEditJob(job: Job) {
    setEditingJobId(job.id);

    setTitle(job.title);
    setDescription(job.description ?? "");
    setStatus(job.status);
    setCompanyId(job.companyId);
    setEmployeeId(job.employeeId ?? "");

    setScheduledAt(
      job.scheduledAt
        ? new Date(job.scheduledAt)
            .toISOString()
            .slice(0, 16)
        : "",
    );

    setShowForm(true);
    setError(null);
  }

  async function handleDeleteJob(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setError(null);

      await deleteJob(id);

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete job",
      );
    }
  }

  if (loading) {
    return (
      <div className="text-lg font-medium text-slate-900">
        Loading Jobs...
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Jobs
          </h1>

          <p className="mt-2 text-slate-600">
            Manage scheduled jobs and assignments.
          </p>
        </div>

        <button
          onClick={() => {
            if (showForm) {
              resetForm();
            }

            setShowForm(!showForm);
            setError(null);
          }}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          {showForm ? "Cancel" : "+ Create Job"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Create / Edit Form */}
      {showForm && (
        <form
          onSubmit={
            editingJobId
              ? handleUpdateJob
              : handleCreateJob
          }
          className="mb-8 rounded-xl border bg-white p-6 shadow-sm"
        >
          <h2 className="mb-6 text-xl font-bold text-slate-900">
            {editingJobId
              ? "Edit Job"
              : "Create New Job"}
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Job Title
              </label>

              <input
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                placeholder="e.g. Faculty Meeting"
                className="w-full rounded-lg border px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              />
            </div>

            {/* Status */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Status
              </label>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
                className="w-full rounded-lg border px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              >
                <option value="PENDING">
                  PENDING
                </option>

                <option value="IN_PROGRESS">
                  IN_PROGRESS
                </option>

                <option value="COMPLETED">
                  COMPLETED
                </option>

                <option value="CANCELLED">
                  CANCELLED
                </option>
              </select>
            </div>

            {/* Company */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Company
              </label>

              <select
                value={companyId}
                onChange={(e) => {
                  setCompanyId(e.target.value);
                  setEmployeeId("");
                }}
                className="w-full rounded-lg border px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              >
                <option value="">
                  Select company
                </option>

                {companies.map((company) => (
                  <option
                    key={company.id}
                    value={company.id}
                  >
                    {company.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Employee */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Employee
              </label>

              <select
                value={employeeId}
                onChange={(e) =>
                  setEmployeeId(e.target.value)
                }
                disabled={!companyId}
                className="w-full rounded-lg border px-4 py-3 text-slate-900 outline-none disabled:bg-slate-100 focus:border-blue-500"
              >
                <option value="">
                  {companyId
                    ? "Select employee"
                    : "Select company first"}
                </option>

                {employees
                  .filter(
                    (employee) =>
                      employee.companyId ===
                      companyId,
                  )
                  .map((employee) => (
                    <option
                      key={employee.id}
                      value={employee.id}
                    >
                      {employee.name}
                      {employee.position
                        ? ` - ${employee.position}`
                        : ""}
                    </option>
                  ))}
              </select>
            </div>

            {/* Scheduled Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Scheduled Date & Time
              </label>

              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) =>
                  setScheduledAt(
                    e.target.value,
                  )
                }
                className="w-full rounded-lg border px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>

              <input
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value,
                  )
                }
                placeholder="Optional description"
                className="w-full rounded-lg border px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Form Buttons */}
          <div className="mt-6 flex justify-end gap-3">
            {editingJobId && (
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                  setError(null);
                }}
                className="rounded-lg border px-6 py-3 font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingJobId
                  ? "Save Changes"
                  : "Create Job"}
            </button>
          </div>
        </form>
      )}

      {/* Jobs Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-800">
                  Job
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-800">
                  Company
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-800">
                  Employee
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-800">
                  Status
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-800">
                  Scheduled
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-800">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => (
                <tr
                  key={job.id}
                  className="border-t"
                >
                  {/* Job */}
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">
                      {job.title}
                    </div>

                    {job.description && (
                      <div className="mt-1 text-sm text-slate-500">
                        {job.description}
                      </div>
                    )}
                  </td>

                  {/* Company */}
                  <td className="px-6 py-4 text-slate-700">
                    {job.company?.name ?? "-"}
                  </td>

                  {/* Employee */}
                  <td className="px-6 py-4 text-slate-700">
                    {job.employee?.name ??
                      "Unassigned"}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                      {job.status}
                    </span>
                  </td>

                  {/* Scheduled */}
                  <td className="px-6 py-4 text-slate-700">
                    {job.scheduledAt
                      ? new Date(
                          job.scheduledAt,
                        ).toLocaleString()
                      : "-"}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          startEditJob(job)
                        }
                        className="rounded-md bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDeleteJob(job.id)
                        }
                        className="rounded-md bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {jobs.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    No jobs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}