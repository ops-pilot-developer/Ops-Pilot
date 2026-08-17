"use client";

import { useEffect, useMemo, useState } from "react";
import { getAttendance } from "../services/attendance.service";
import type { Attendance } from "../types/attendance.types";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    async function loadAttendance() {
      try {
        setLoading(true);
        const data = await getAttendance();
        setAttendance(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load attendance",
        );
      } finally {
        setLoading(false);
      }
    }

    loadAttendance();
  }, []);

  const filteredAttendance = useMemo(() => {
    return attendance.filter((record) => {
      const employeeName = record.employee?.name?.toLowerCase() ?? "";
      const companyName = record.company?.name?.toLowerCase() ?? "";
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        employeeName.includes(query) ||
        companyName.includes(query);

      const matchesStatus =
        statusFilter === "ALL" ||
        record.status.toUpperCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [attendance, search, statusFilter]);

  const presentCount = attendance.filter(
    (item) => item.status.toUpperCase() === "PRESENT",
  ).length;

  const absentCount = attendance.filter(
    (item) => item.status.toUpperCase() === "ABSENT",
  ).length;

  const lateCount = attendance.filter(
    (item) => item.status.toUpperCase() === "LATE",
  ).length;

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <div className="h-9 w-64 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-3 h-5 w-96 animate-pulse rounded bg-slate-200" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-2xl bg-white shadow-sm"
            />
          ))}
        </div>

        <div className="h-96 animate-pulse rounded-2xl bg-white shadow-sm" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="text-lg font-semibold text-red-800">
          Unable to load attendance
        </h2>

        <p className="mt-2 text-sm text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white shadow-sm">
              ✓
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Attendance
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Monitor employee attendance and daily workforce activity.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-blue-500">
            Admin Area
          </p>

          <p className="mt-1 text-sm font-semibold text-blue-900">
            Attendance Management
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Present
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {presentCount}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-xl text-emerald-600">
              ✓
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Absent
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {absentCount}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-xl text-red-600">
              !
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Late
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {lateCount}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-600">
              ◷
            </div>
          </div>
        </div>
      </div>

      {/* Attendance table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Attendance Records
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredAttendance.length} record
              {filteredAttendance.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="Search employee or company..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="ALL">All Status</option>
              <option value="PRESENT">Present</option>
              <option value="ABSENT">Absent</option>
              <option value="LATE">Late</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Employee
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Company
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Date
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Check In
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Check Out
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-14 text-center"
                  >
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-400">
                        —
                      </div>

                      <h3 className="mt-4 font-semibold text-slate-800">
                        No attendance records
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        No records match your current search or filter.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredAttendance.map((record) => {
                  const status = record.status.toUpperCase();

                  const statusClass =
                    status === "PRESENT"
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : status === "ABSENT"
                        ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                        : "bg-amber-50 text-amber-700 ring-1 ring-amber-200";

                  return (
                    <tr
                      key={record.id}
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                            {record.employee.name
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-slate-900">
                              {record.employee.name}
                            </p>

                            {record.employee.position && (
                              <p className="text-xs text-slate-500">
                                {record.employee.position}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        {record.company.name}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(record.date).toLocaleDateString(
                          undefined,
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}
                        >
                          {record.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {record.checkIn
                          ? new Date(
                              record.checkIn,
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {record.checkOut
                          ? new Date(
                              record.checkOut,
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}