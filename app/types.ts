export type RequestStatus = "open" | "closed";

export interface Request {
  id: string;
  customer: string;
  email: string;
  phone: string;
  subject: string;
  dueDate: string;
  status: RequestStatus;
  notes: string;
}

export interface RequestFormValues {
  customer: string;
  email: string;
  phone: string;
  subject: string;
  dueDate: string;
  notes: string;
}

export interface Curriculo {
  id: string;
  name: string;
  desiredRole: string;
  email: string;
  phone: string;
  cpf: string;
  summary: string;
  experiences: string;
  education: string;
  skills: string[];
  image: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  institution: string;
  course: string;
  period: string;
  description: string;
}

export interface CurriculoFormValues {
  name: string;
  desiredRole: string;
  email: string;
  phone: string;
  cpf: string;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: string;
  image: FileList | null;
}
