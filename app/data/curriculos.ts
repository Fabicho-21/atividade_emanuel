import type { Curriculo } from "../types";

const STORAGE_KEY = "curriculos";

const initialCurriculos: Curriculo[] = [
  {
    id: "1",
    name: "Ana Mendes",
    desiredRole: "Product Designer",
    email: "ana.mendes@example.com",
    phone: "(11) 98765-4321",
    cpf: "123.456.789-00",
    summary: "Designer com 8 anos de experiência em produtos digitais e foco em usabilidade.",
    experiences:
      "Líder de design na AgTech, desenvolvimento de plataformas SaaS, design system e pesquisa com usuários. Anteriormente, atuou em fintechs e startups de educação.",
    education: "Bacharel em Design pela Universidade de São Paulo. Cursos de UX Research e Design de Produto.",
    skills: ["UX Research", "Design System", "Prototipagem", "Figma", "Mobile"],
    image: "/curriculo-1.jpg",
  },
  {
    id: "2",
    name: "Bruno Alves",
    desiredRole: "Desenvolvedor Front-end",
    email: "bruno.alves@example.com",
    phone: "(21) 91234-5678",
    cpf: "987.654.321-00",
    summary: "Desenvolvedor especializado em React e Next.js com experiência em e-commerce e aplicações corporativas.",
    experiences:
      "Atuou em projetos com React, TypeScript e testes automatizados. Criou dashboards de métricas em tempo real e melhorou a performance de aplicações web.",
    education: "Engenharia de Software pela PUC-Rio. Certificação em AWS e performance web.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Acessibilidade"],
    image: "/curriculo-2.jpg",
  },
  {
    id: "3",
    name: "Camila Ferreira",
    desiredRole: "Analista de Dados",
    email: "camila.ferreira@example.com",
    phone: "(31) 99876-5432",
    cpf: "321.654.987-00",
    summary: "Analista de dados com forte histórico em dashboards e tratamento de grandes volumes de dados.",
    experiences:
      "Desenvolveu relatórios estratégicos para liderança usando BI e Python. Participou de projetos cross-functional e implementação de automações.",
    education: "Licenciatura em Matemática e pós-graduação em Ciência de Dados.",
    skills: ["Power BI", "SQL", "Python", "ETL", "Data Visualization"],
    image: "/curriculo-3.jpg",
  },
];

function getStoredCurriculos(): Curriculo[] {
  if (typeof window === "undefined") return initialCurriculos;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialCurriculos;
  } catch {
    return initialCurriculos;
  }
}

function setStoredCurriculos(curriculos: Curriculo[]): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));
  } catch (error) {
    console.error("Erro ao salvar currículos:", error);
  }
}

export function getCurriculos(): Curriculo[] {
  return getStoredCurriculos();
}

export function addCurriculo(curriculo: Omit<Curriculo, "id">): Curriculo {
  const curriculos = getStoredCurriculos();
  const newCurriculo: Curriculo = {
    ...curriculo,
    id: String(Date.now()),
  };

  const updatedCurriculos = [newCurriculo, ...curriculos];
  setStoredCurriculos(updatedCurriculos);

  return newCurriculo;
}

export function updateCurriculo(id: string, updates: Partial<Curriculo>): Curriculo | null {
  const curriculos = getStoredCurriculos();
  const index = curriculos.findIndex((c) => c.id === id);

  if (index === -1) return null;

  const updatedCurriculo = { ...curriculos[index], ...updates };
  curriculos[index] = updatedCurriculo;
  setStoredCurriculos(curriculos);

  return updatedCurriculo;
}

export function deleteCurriculo(id: string): boolean {
  const curriculos = getStoredCurriculos();
  const filteredCurriculos = curriculos.filter((c) => c.id !== id);

  if (filteredCurriculos.length === curriculos.length) return false;

  setStoredCurriculos(filteredCurriculos);
  return true;
}
