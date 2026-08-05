import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";

export default function HomePage() {
  return (
    <AppLayout>
      <DashboardPage />
    </AppLayout>
  );
}