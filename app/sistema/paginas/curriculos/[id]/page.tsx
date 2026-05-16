"use client";

import Image from "next/image";
import { FiMail, FiPhone, FiMapPin, FiArrowLeft } from "react-icons/fi";
import { getCurriculos } from "../../../../data/curriculos";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";
import Link from "next/link";

interface CurriculoDetailPageProps {
  params: {
    id: string;
  };
}

export default function CurriculoDetailPage({ params }: CurriculoDetailPageProps) {
  const { id } = params;
  const curriculo = getCurriculos().find((item) => item.id === id) ?? null;

  if (curriculo === null) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
        <div className="mx-auto w-full max-w-5xl p-10 text-center">
          <p className="text-lg text-neutral-600 dark:text-neutral-400">Carregando currículo...</p>
        </div>
      </main>
    );
  }

  if (curriculo === null) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
        <div className="mx-auto w-full max-w-5xl p-10 text-center">
          <p className="text-lg text-neutral-600 dark:text-neutral-400">Currículo não encontrado.</p>
          <Link
            href="/sistema/paginas/curriculos"
            className="mt-6 inline-flex rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Voltar à lista
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <div className="flex items-center gap-4">
          <Link
            href="/sistema/paginas/curriculos"
            className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <FiArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </div>

        <section className="rounded-[2rem] bg-white p-10 shadow-[0_35px_45px_rgba(15,23,42,0.08)] dark:bg-zinc-900">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_0.5fr]">
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-zinc-400">Currículo</p>
                  <h1 className="mt-2 text-4xl font-semibold text-slate-950 dark:text-zinc-50">{curriculo.name}</h1>
                  <p className="mt-2 text-lg text-slate-600 dark:text-zinc-400">{curriculo.desiredRole}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {curriculo.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-zinc-800 dark:bg-zinc-950">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-zinc-400">Contato</p>
                  <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-zinc-200">
                    <p className="flex items-center gap-2"><FiMail /> {curriculo.email}</p>
                    <p className="flex items-center gap-2"><FiPhone /> {curriculo.phone}</p>
                    <p className="flex items-center gap-2"><FiMapPin /> CPF: {curriculo.cpf}</p>
                  </div>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-zinc-800 dark:bg-zinc-950">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-zinc-400">Formação</p>
                  <p className="mt-4 text-sm leading-6 text-slate-700 dark:text-zinc-200">{curriculo.education}</p>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="overflow-hidden">
                  <div className="p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-zinc-400">Resumo profissional</p>
                    <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-zinc-200">{curriculo.summary}</p>
                  </div>
                </Card>
                <Card className="overflow-hidden">
                  <div className="p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-zinc-400">Experiências profissionais</p>
                    <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-zinc-200">{curriculo.experiences}</p>
                  </div>
                </Card>
              </div>
            </div>
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="relative h-72 w-full">
                  <Image
                    src={curriculo.image}
                    alt={curriculo.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
              <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-zinc-400">Ações</p>
                <div className="flex flex-col gap-3">
                  <Button className="w-full">Enviar proposta</Button>
                  <Button variant="secondary" className="w-full">Baixar PDF</Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
