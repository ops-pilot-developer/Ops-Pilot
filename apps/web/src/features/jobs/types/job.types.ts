export interface JobCompany {
  id: string;
  name: string;
}

export interface JobEmployee {
  id: string;
  name: string;
  position: string | null;
}

export interface Job {
  id: string;
  title: string;
  description: string | null;
  status: string;
  scheduledAt: string | null;
  companyId: string;
  employeeId: string | null;
  createdAt: string;
  updatedAt: string;
  company: JobCompany;
  employee: JobEmployee | null;
}