import AppLayout from "@/components/layout/AppLayout";
import EmployeesPage from "@/features/employees/pages/EmployeesPage";

export default function EmployeesRoute() {
  return (
    <AppLayout>
      <EmployeesPage />
    </AppLayout>
  );
}