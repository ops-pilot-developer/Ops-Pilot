"use client";

import { useEffect, useState } from "react";

import StatsCard from "../components/StatsCard";
import RecentJobs from "../components/RecentJobs";

import { getDashboardStats } from "../services/dashboard.service";
import type { DashboardStats } from "../types/dashboard.types";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      const data = await getDashboardStats();
      setStats(data);
    }

    loadDashboard();
  }, []);

  if (!stats) {
    return (
      <div className="text-lg font-medium">
        Loading Dashboard...
      </div>
    );
  }

  return (
  <div className="text-slate-900">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Dashboard
      </h1>

      <p className="mt-2 text-slate-700">
        Welcome back, Admin 👋
      </p>
    </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Companies"
          value={stats.companies.toString()}
          description="Active Companies"
        />

        <StatsCard
          title="Employees"
          value={stats.employees.toString()}
          description="Registered Employees"
        />

        <StatsCard
          title="Jobs Today"
          value={stats.jobsToday.toString()}
          description="Scheduled Jobs"
        />

        <StatsCard
          title="Attendance"
          value={`${stats.attendance}%`}
          description="Today's Attendance"
        />
      </div>

      <div className="mt-8">
        <RecentJobs />
      </div>
    </div>
  );
}