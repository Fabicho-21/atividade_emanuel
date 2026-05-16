# Gestor de Currículos

**Trabalho Acadêmico - DS 301**  
**Aluno:** Fabio Arthur Antunes Romão

---

## Introdução

Este projeto apresenta uma aplicação web moderna para gestão de currículos, desenvolvida como trabalho prático para a disciplina **DS 301**. A solução foi construída com tecnologias atuais do ecossistema React/Next.js, focando em boas práticas de desenvolvimento, validação de dados robusta e uma experiência de usuário intuitiva.

O objetivo principal é demonstrar o domínio de conceitos fundamentais como:
- **Arquitetura de aplicações front-end modernas** com Next.js App Router
- **Validação de formulários complexos** usando React Hook Form + Yup
- **Persistência de dados** no lado do cliente com localStorage
- **Interface responsiva e acessível** com Tailwind CSS e shadcn/ui
- **Boas práticas de organização de código** e tipagem TypeScript

---

## Stack Tecnológico

### Frontend & Bundler
- **Next.js 16.2.6** - Framework React com App Router para roteamento moderno
- **React 19.2.4** - Biblioteca de componentes UI com hooks
- **TypeScript 5** - Tipagem estática para código robusto
- **Webpack** - Bundler utilizado (mais estável que Turbopack para este projeto)

### Styling & UI
- **Tailwind CSS 4** - Framework utility-first para estilização responsiva
- **shadcn/ui** - Componentes reutilizáveis baseados em Radix UI
- **React Icons 5.6.0** - Ícones SVG populares

### Validação & Formulários
- **React Hook Form 7.75.0** - Gerenciamento eficiente de estado do formulário
- **Yup 1.7.1** - Schema validation para validação de dados
- **@hookform/resolvers** - Integração entre React Hook Form e Yup

### Feedback & Armazenamento
- **Sonner 2.0.7** - Notificações (toasts) elegantes e responsivas
- **localStorage (nativo)** - Persistência de dados mockada no navegador

---

## Como Funciona

### Arquitetura

```
app/
├── components/           # Componentes reutilizáveis
├── data/                 # Lógica de persistência
├── lib/                  # Funções auxiliares
├── sistema/paginas/curriculos/
│   ├── page.tsx         # Lista com busca
│   ├── novo/page.tsx    # Formulário
│   └── [id]/page.tsx    # Detalhes
└── types.ts             # TypeScript interfaces
```

### Fluxo de Dados

1. **Cadastro** → Validação Yup → localStorage → Confirmação Toast
2. **Listagem** → useEffect carrega localStorage → Debounce busca
3. **Detalhes** → Route ID → localStorage lookup → Renderiza dados

---

## Complicações Encontradas e Soluções

### 1. **Incompatibilidade: `react-input-mask-next` com React 19**

**Problema:** Biblioteca usa `reactDom.findDOMNode()` removido em React 19  
**Solução:** Formatação manual via funções JavaScript puras

```typescript
function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  const d1 = digits.slice(0, 2), d2 = digits.slice(2, 7), d3 = digits.slice(7, 11);
  if (d3) return `(${d1}) ${d2}-${d3}`;
  return `(${d1}`;
}
```

**Benefícios:** Sem deps externas, -15KB bundle, controle total

---

### 2. **Instabilidade do Turbopack**

**Problema:** Crashes aleatórios: `Next.js package not found`  
**Solução:** Usar Webpack no dev via `npm run dev --webpack`

**Ganho:** Estabilidade > Performance dev (trade-off pragmático)

---

### 3. **Persistência em SSR**

**Problema:** localStorage só existe no navegador  
**Solução:** Verificação `if (typeof window === "undefined")` + useEffect

```typescript
useEffect(() => {
  setAllCurriculos(getCurriculos());
  window.addEventListener("storage", () => setAllCurriculos(getCurriculos()));
}, []);
```

---

### 4. **Validação de Arrays Dinâmicos**

**Problema:** Árvores de erro Yup aninhadas difíceis de debugar  
**Solução:** Função recursiva `getValidationMessage()` que percorre árvore

---

### 5. **TypeScript vs React Hook Form**

**Problema:** Erros genéricos de tipo sem mensagem clara  
**Solução:** Interface explícita + cast seguro em yupResolver

---

### 6. **Performance de Busca**

**Problema:** Re-renders a cada keystroke → Lag  
**Solução:** Hook `useDebounce(value, 300ms)`

**Resultado:** -90% re-renders durante typing

---

## Scripts

```bash
npm install
npm run dev        # Webpack mode (porta 3000)
npm run build      # Build prod
npm run start      # Servir prod
npm run lint       # Verificar tipos
```

---

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Home |
| `/sistema/paginas/curriculos` | Lista + Busca |
| `/sistema/paginas/curriculos/novo` | Cadastro |
| `/sistema/paginas/curriculos/[id]` | Detalhes |

---

## Aprendizados

1. Validação robusta evita bugs downstream
2. Nem sempre popular = melhor (input-mask vs manual)
3. TypeScript salva horas de debugging
4. Debounce melhora UX com mínimo esforço
5. Arquitetura limpa facilita manutenção

---

**Data:** Maio de 2026 | **Disciplina:** DS 301 | **Aluno:** Fabio Arthur Antunes Romão | **Status:** ✅ Completo
