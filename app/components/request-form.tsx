"use client";

import { Controller, useForm, type Resolver } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { toast } from "sonner";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import type { RequestFormValues } from "../types";

interface RequestFormProps {
  onCreate: (values: RequestFormValues) => void;
}

const today = new Date().toISOString().slice(0, 10);

const requestSchema = yup
  .object({
    customer: yup.string().trim().required("Informe o nome do cliente."),
    email: yup.string().trim().email("Use um e-mail válido.").required("Informe o e-mail."),
    phone: yup
      .string()
      .required("Informe o telefone.")
      .matches(/^[0-9()\s-]+$/, "Use apenas números no telefone.")
      .min(15, "Use o formato (99) 99999-9999."),
    subject: yup.string().trim().required("Descreva o assunto do pedido."),
    dueDate: yup
      .string()
      .required("Defina uma data de vencimento.")
      .test("not-in-past", "A data não pode ser anterior a hoje.", (value) => {
        if (!value) return false;
        return new Date(value) >= new Date(today);
      }),
    notes: yup
      .string()
      .trim()
      .max(400, "Notas deve ter no máximo 400 caracteres.")
      .transform((value) => (value ?? ""))
      .default("")
      .notRequired(),
  })
  .required();

export function RequestForm({ onCreate }: RequestFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RequestFormValues>({
    resolver: yupResolver(requestSchema) as Resolver<RequestFormValues>,
    defaultValues: {
      customer: "",
      email: "",
      phone: "",
      subject: "",
      dueDate: "",
      notes: "",
    },
  });

  async function onSubmit(values: RequestFormValues) {
    onCreate(values);
    reset();
    toast.success("Pedido adicionado com sucesso.");
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-zinc-50">Adicionar novo pedido</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-zinc-400">
          Preencha os campos abaixo para observar a validação via React Hook Form, Yup e máscara de telefone.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="customer">Cliente</Label>
            <Input id="customer" placeholder="Nome completo" {...register("customer")} />
            {errors.customer ? <p className="text-xs text-rose-600">{errors.customer.message}</p> : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" placeholder="nome@exemplo.com" {...register("email")} />
            {errors.email ? <p className="text-xs text-rose-600">{errors.email.message}</p> : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Telefone</Label>
            <Controller
              control={control}
              name="phone"
              render={({ field }) => (
                <IMaskInput
                  mask="(00) 00000-0000"
                  value={field.value}
                  onAccept={(value) => field.onChange(value)}
                  onBlur={field.onBlur}
                  className="flex h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-slate-600 focus:ring-2 focus:ring-slate-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
                  placeholder="(21) 99999-9999"
                />
              )}
            />
            {errors.phone ? <p className="text-xs text-rose-600">{errors.phone.message}</p> : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate">Vencimento</Label>
            <Input id="dueDate" type="date" {...register("dueDate")} />
            {errors.dueDate ? <p className="text-xs text-rose-600">{errors.dueDate.message}</p> : null}
          </div>

          <div className="sm:col-span-2 space-y-2">
            <Label htmlFor="subject">Assunto</Label>
            <Input id="subject" placeholder="Ex: Atualização de contrato" {...register("subject")} />
            {errors.subject ? <p className="text-xs text-rose-600">{errors.subject.message}</p> : null}
          </div>

          <div className="sm:col-span-2 space-y-2">
            <Label htmlFor="notes">Notas</Label>
            <Textarea id="notes" placeholder="Detalhes adicionais do pedido" {...register("notes")} />
            {errors.notes ? <p className="text-xs text-rose-600">{errors.notes.message}</p> : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" disabled={isSubmitting}>
            Criar pedido
          </Button>
        </div>
      </form>
    </section>
  );
}
