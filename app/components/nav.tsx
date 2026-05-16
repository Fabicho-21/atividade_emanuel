"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiFileText, FiPlus, FiMenu } from "react-icons/fi";
import { useState } from "react";

const links = [
  { href: "/", label: "Home", icon: FiHome },
  { href: "/sistema/paginas/curriculos", label: "Currículos", icon: FiFileText },
  { href: "/sistema/paginas/curriculos/novo", label: "Novo", icon: FiPlus },
];

export function Nav() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getLinkClass = (linkHref: string) => {
    const isActive = pathname === linkHref || pathname.startsWith(`${linkHref}/`);
    return `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
      isActive
        ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
        : "text-neutral-700 hover:bg-primary-50 hover:text-primary-700 dark:text-neutral-300 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
    }`;
  };

  return (
    <nav className="flex items-center">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={getLinkClass(link.href)} aria-current={pathname === link.href ? "page" : undefined}>
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center gap-2 rounded-lg p-2 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
          aria-label="Menu"
        >
          <FiMenu className="h-5 w-5" />
        </button>

        {isMobileMenuOpen && (
          <div className="absolute right-4 top-full mt-2 w-48 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
            {links.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                      : "text-neutral-700 hover:bg-primary-50 hover:text-primary-700 dark:text-neutral-300 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}


