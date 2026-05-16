"use client";

import { useState, useMemo, useEffect } from "react";
import { getCurriculos } from "../../../data/curriculos";
import { CurriculoCard } from "../../../components/curriculo-card";
import { Card } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { FiSearch } from "react-icons/fi";
import Link from "next/link";
import type { Curriculo } from "../../../types";

// Hook customizado para debounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function CurriculosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300); // 300ms de debounce
  const [allCurriculos, setAllCurriculos] = useState<Curriculo[]>([]);

  useEffect(() => {
    setAllCurriculos(getCurriculos());

    const onStorage = () => setAllCurriculos(getCurriculos());
    window.addEventListener("storage", onStorage);

    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const filteredCurriculos = useMemo(() => {
    if (!debouncedSearchTerm.trim()) {
      return allCurriculos;
    }

    const term = debouncedSearchTerm.toLowerCase();
    return allCurriculos.filter(
      (curriculo) =>
        curriculo.name.toLowerCase().includes(term) ||
        curriculo.desiredRole.toLowerCase().includes(term)
    );
  }, [allCurriculos, debouncedSearchTerm]);

  return (
    <main className="min-h-screen bg-neutral-50 px-6 py-10 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="rounded-3xl bg-white p-10 shadow-xl dark:bg-neutral-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Lista de Currículos</p>
              <h1 className="mt-3 text-4xl font-semibold text-neutral-900 dark:text-neutral-50">Encontre talentos qualificados direto do painel.</h1>
            </div>
            <Link
              href="/sistema/paginas/curriculos/novo"
              className="inline-flex rounded-3xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Novo currículo
            </Link>
          </div>

          <div className="mt-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="search" className="flex items-center gap-2">
                <FiSearch className="h-4 w-4" />
                Buscar candidatos
              </Label>
              <Input
                id="search"
                type="text"
                placeholder="Digite nome ou cargo desejado..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-md"
              />
            </div>

            <Card className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex flex-wrap gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                <Badge>Atualizado</Badge>
                <Badge variant="secondary">
                  {filteredCurriculos.length} de {allCurriculos.length} currículos
                  {debouncedSearchTerm && ` (filtrados)`}
                </Badge>
                <Badge variant="secondary">Pesquisa inteligente</Badge>
                {searchTerm && searchTerm !== debouncedSearchTerm && (
                  <Badge variant="outline" className="animate-pulse">
                    Buscando...
                  </Badge>
                )}
              </div>
            </Card>
          </div>
        </section>

        <div className="space-y-6">
          {filteredCurriculos.length === 0 ? (
            <Card className="rounded-3xl border border-neutral-200 bg-white p-12 text-center dark:border-neutral-800 dark:bg-neutral-950">
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                {searchTerm ? "Nenhum currículo encontrado para esta busca." : "Nenhum currículo cadastrado ainda."}
              </p>
              <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-500">
                {searchTerm
                  ? "Tente ajustar os termos da busca."
                  : "Comece adicionando o primeiro currículo através do botão \"Novo currículo\"."
                }
              </p>
            </Card>
          ) : (
            filteredCurriculos.map((curriculo) => (
              <CurriculoCard key={curriculo.id} curriculo={curriculo} />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
