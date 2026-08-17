import AppLayout from "@/components/layout/AppLayout";
import JobsPage from "@/features/jobs/pages/JobsPage";

export default function JobsRoute() {
  return (
    <AppLayout>
      <JobsPage />
    </AppLayout>
  );
}