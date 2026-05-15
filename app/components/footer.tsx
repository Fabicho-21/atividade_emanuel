import Link from "next/link";
import { FiHeart, FiShield, FiFileText, FiGithub } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/50 px-6 py-8 dark:border-neutral-800 dark:bg-neutral-950/50">
      <div className="container-responsive">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Copyright e mensagem */}
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <span>© {new Date().getFullYear()} Gestor de Talentos.</span>
            <span className="hidden sm:inline">Feito com</span>
            <FiHeart className="h-4 w-4 text-red-500" />
            <span className="hidden sm:inline">para encontrar os melhores talentos.</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400"
            >
              <FiShield className="h-4 w-4" />
              Privacidade
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400"
            >
              <FiFileText className="h-4 w-4" />
              Termos
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400"
            >
              <FiGithub className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

