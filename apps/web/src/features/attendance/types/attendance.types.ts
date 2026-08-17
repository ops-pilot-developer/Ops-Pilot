export interface Attendance {
  id: string;
  date: string;
  status: string;
  checkIn: string | null;
  checkOut: string | null;
  companyId: string;
  employeeId: string;
  createdAt: string;
  updatedAt: string;

  company: {
    id: string;
    name: string;
  };

  employee: {
    id: string;
    name: string;
    position: string | null;
  };
}