import { Nav } from "./nav";
import { FiBriefcase, FiUsers } from "react-icons/fi";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/95">
      <div className="container-responsive">
        <div className="flex items-center justify-between py-4">
          {/* Logo e título */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white">
              <FiBriefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Sistema de Currículos
              </p>
              <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                Gestor de Talentos
              </h1>
            </div>
          </div>

          {/* Navegação */}
          <Nav />
        </div>
      </div>
    </header>
  );
}

