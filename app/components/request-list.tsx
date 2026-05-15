"use client";

import type { Request } from "../types";
import { FiPhone } from "react-icons/fi";

interface RequestListProps {
  requests: Request[];
  onToggleStatus: (id: string) => void;
}

export function RequestList({ requests, onToggleStatus }: RequestListProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-zinc-50">Pedidos ativos</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-zinc-400">
            Acompanhe os itens mockados e altere o status para manter controle rápido.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {requests.map((request) => (
          <article key={request.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-zinc-400">
                  {request.status === "open" ? "Aberto" : "Concluído"}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-zinc-50">{request.subject}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-zinc-400">{request.notes}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">{request.customer}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">{request.email}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center gap-2">
                  <FiPhone className="h-4 w-4" />
                  {request.phone}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">Vencimento {request.dueDate}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onToggleStatus(request.id)}
                className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                {request.status === "open" ? "Marcar como concluído" : "Reabrir pedido"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
