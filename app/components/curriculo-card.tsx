"use client";

import Link from "next/link";
import { FiArrowRight, FiMail, FiPhone, FiMapPin, FiUser } from "react-icons/fi";
import type { Curriculo } from "../types";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import Image from "next/image";

interface CurriculoCardProps {
  curriculo: Curriculo;
}

export function CurriculoCard({ curriculo }: CurriculoCardProps) {
  return (
    <Card className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
      <div className="p-6">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
              <Image
                src={curriculo.image}
                alt={curriculo.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <FiUser className="h-4 w-4 text-neutral-400" />
                  <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    {curriculo.desiredRole}
                  </p>
                </div>
                <h2 className="mt-1 text-xl font-semibold text-neutral-900 dark:text-neutral-50 truncate">
                  {curriculo.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2">
                  {curriculo.summary}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {curriculo.skills.slice(0, 3).map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="text-xs bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                >
                  {skill}
                </Badge>
              ))}
              {curriculo.skills.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{curriculo.skills.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-neutral-800">
          <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-1">
              <FiMail className="h-4 w-4" />
              <span className="hidden sm:inline">{curriculo.email}</span>
            </div>
            <div className="flex items-center gap-1">
              <FiPhone className="h-4 w-4" />
              <span className="hidden sm:inline">{curriculo.phone}</span>
            </div>
          </div>

          <Link
            href={`/sistema/paginas/curriculos/${curriculo.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-primary-700 hover:shadow-md focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 group-hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
          >
            Ver perfil
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}

