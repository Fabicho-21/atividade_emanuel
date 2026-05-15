import Link from "next/link";
import { Badge } from "./components/ui/badge";
import { Card } from "./components/ui/card";
import { FiZap, FiSearch, FiLayers, FiArrowRight, FiPlus, FiEye } from "react-icons/fi";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="container-responsive py-16">
        {/* Hero Section */}
        <section className="mb-20 rounded-3xl bg-white p-8 shadow-xl dark:bg-neutral-900 lg:p-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400">
                  <FiZap className="mr-1 h-3 w-3" />
                  Gestão de Currículos
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 lg:text-5xl">
                  Conecte talentos ao seu processo seletivo com{" "}
                  <span className="text-primary-600 dark:text-primary-400">clareza</span> e{" "}
                  <span className="text-primary-600 dark:text-primary-400">velocidade</span>.
                </h1>
                <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Plataforma modular com cadastro, listagem e visualização de currículos, construída com componentes reutilizáveis e formulários responsivos.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/sistema/paginas/curriculos"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-700 hover:shadow-lg focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-600"
                >
                  <FiEye className="h-4 w-4" />
                  Ver currículos
                  <FiArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/sistema/paginas/curriculos/novo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:border-primary-600 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
                >
                  <FiPlus className="h-4 w-4" />
                  Cadastrar novo
                </Link>
              </div>
            </div>

            {/* Benefits Cards */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="h-8 w-1 rounded-full bg-primary-500"></div>
                <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Benefícios
                </p>
              </div>

              <div className="space-y-4">
                <Card className="rounded-xl border border-neutral-200 bg-white p-6 transition-all hover:shadow-md dark:border-neutral-800 dark:bg-neutral-800">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/20">
                      <FiZap className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Cadastro rápido</h3>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Formulário com validação e upload de imagem para onboarding ágil.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="rounded-xl border border-neutral-200 bg-white p-6 transition-all hover:shadow-md dark:border-neutral-800 dark:bg-neutral-800">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/20">
                      <FiSearch className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Busca simples</h3>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Acesse rapidamente resumos e perfis completos de candidatos.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="rounded-xl border border-neutral-200 bg-white p-6 transition-all hover:shadow-md dark:border-neutral-800 dark:bg-neutral-800">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/20">
                      <FiLayers className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Arquitetura limpa</h3>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Componentes modulados para expansão e manutenção do sistema.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid gap-6 sm:grid-cols-3">
          <Card className="rounded-xl border border-neutral-200 bg-white p-6 text-center dark:border-neutral-800 dark:bg-neutral-900">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">3+</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Currículos cadastrados</div>
          </Card>
          <Card className="rounded-xl border border-neutral-200 bg-white p-6 text-center dark:border-neutral-800 dark:bg-neutral-900">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">100%</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Responsivo</div>
          </Card>
          <Card className="rounded-xl border border-neutral-200 bg-white p-6 text-center dark:border-neutral-800 dark:bg-neutral-900">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">24/7</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Acesso localStorage</div>
          </Card>
        </section>
      </div>
    </main>
  );
}

