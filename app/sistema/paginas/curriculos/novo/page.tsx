"use client";

import { useState, type ChangeEvent } from "react";
import { useForm, Controller, useFieldArray, type Resolver } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { IMaskInput } from "react-imask";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";
import { Card } from "../../../../components/ui/card";
import { addCurriculo } from "../../../../data/curriculos";
import { toast } from "sonner";
import type { CurriculoFormValues } from "../../../../types";
import { useRouter } from "next/navigation";

const phoneMask = "(00) 00000-0000";
const cpfMask = "000.000.000-00";

const schema = yup.object({
  name: yup.string().trim().required("Informe o nome.").min(3, "Nome muito curto."),
  desiredRole: yup.string().trim().required("Informe o cargo desejado."),
  email: yup.string().trim().email("Use um e-mail válido.").required("Informe o e-mail."),
  phone: yup
    .string()
    .required("Informe o telefone.")
    .matches(/^\(\d{2}\) \d{5}-\d{4}$/, "Use o formato (99) 99999-9999."),
  cpf: yup.string().required("Informe o CPF.").matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "Use o formato 000.000.000-00."),
  summary: yup.string().trim().required("Informe o resumo profissional.").min(20, "Resumo muito curto."),
  experiences: yup.array().of(
    yup.object({
      company: yup.string().trim().required("Empresa é obrigatória."),
      role: yup.string().trim().required("Cargo é obrigatório."),
      period: yup.string().trim().required("Período é obrigatório."),
      description: yup.string().trim().required("Descrição é obrigatória.").min(10, "Descrição muito curta."),
    })
  ).min(1, "Adicione pelo menos uma experiência profissional."),
  education: yup.array().of(
    yup.object({
      institution: yup.string().trim().required("Instituição é obrigatória."),
      course: yup.string().trim().required("Curso é obrigatório."),
      period: yup.string().trim().required("Período é obrigatório."),
      description: yup.string().trim().required("Descrição é obrigatória.").min(10, "Descrição muito curta."),
    })
  ).min(1, "Adicione pelo menos uma formação acadêmica."),
  skills: yup.string().trim().required("Informe ao menos uma habilidade."),
  image: yup.mixed().notRequired(),
});

export default function NovoCurriculoPage() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CurriculoFormValues>({
    resolver: yupResolver(schema) as Resolver<CurriculoFormValues>,
    defaultValues: {
      name: "",
      desiredRole: "",
      email: "",
      phone: "",
      cpf: "",
      summary: "",
      experiences: [{ company: "", role: "", period: "", description: "" }],
      education: [{ institution: "", course: "", period: "", description: "" }],
      skills: "",
      image: null,
    },
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: "experiences",
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: "education",
  });

  function handleImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setPreview(null);
      return;
    }
    setPreview(URL.createObjectURL(file));
  }

  async function onSubmit(values: CurriculoFormValues) {
    try {
      // Simular upload da imagem (usar uma imagem padrão por enquanto)
      const imageUrl = preview ? "/curriculo-default.jpg" : "/curriculo-default.jpg";

      const skillsArray = values.skills.split(",").map(skill => skill.trim()).filter(Boolean);

      // Converter arrays de objetos para strings formatadas
      const experiencesText = values.experiences
        .map(exp => `${exp.role} na ${exp.company} (${exp.period})\n${exp.description}`)
        .join("\n\n");

      const educationText = values.education
        .map(edu => `${edu.course} - ${edu.institution} (${edu.period})\n${edu.description}`)
        .join("\n\n");

      const newCurriculo = addCurriculo({
        name: values.name,
        desiredRole: values.desiredRole,
        email: values.email,
        phone: values.phone,
        cpf: values.cpf,
        summary: values.summary,
        experiences: experiencesText,
        education: educationText,
        skills: skillsArray,
        image: imageUrl,
      });

      toast.success("Currículo criado com sucesso!", {
        description: `${values.name} foi adicionado à lista de candidatos.`,
      });

      reset();
      setPreview(null);

      // Redirecionar para a página de detalhes
      router.push(`/sistema/paginas/curriculos/${newCurriculo.id}`);
    } catch (error) {
      console.error("Erro ao salvar currículo:", error);
      toast.error("Erro ao salvar currículo", {
        description: "Ocorreu um erro inesperado. Tente novamente.",
      });
    }
  }


  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="container-responsive py-10">
        <section className="rounded-3xl bg-white p-8 shadow-xl dark:bg-neutral-900 lg:p-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Cadastro de currículo</p>
              <h1 className="mt-3 text-4xl font-semibold text-neutral-900 dark:text-neutral-50">Preencha os dados do candidato</h1>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Inclua informações pessoais, experiências, formação e habilidades. O upload de imagem é simulado localmente.
            </p>
          </div>

          <form className="mt-10 space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" placeholder="Nome completo" {...register("name")} />
                {errors.name ? <p className="text-xs text-red-600 dark:text-red-400">{errors.name.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="desiredRole">Cargo desejado</Label>
                <Input id="desiredRole" placeholder="Ex: Product Designer" {...register("desiredRole")} />
                {errors.desiredRole ? <p className="text-xs text-red-600 dark:text-red-400">{errors.desiredRole.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" placeholder="nome@exemplo.com" {...register("email")} />
                {errors.email ? <p className="text-xs text-red-600 dark:text-red-400">{errors.email.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Controller
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <IMaskInput
                      mask={phoneMask}
                      value={field.value}
                      onAccept={(value) => field.onChange(value)}
                      onBlur={field.onBlur}
                      className="flex h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:placeholder:text-neutral-400 dark:focus:border-primary-400 dark:focus:ring-primary-400/20"
                      placeholder="(21) 99999-9999"
                    />
                  )}
                />
                {errors.phone ? <p className="text-xs text-red-600 dark:text-red-400">{errors.phone.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cpf">CPF</Label>
                <Controller
                  control={control}
                  name="cpf"
                  render={({ field }) => (
                    <IMaskInput
                      mask={cpfMask}
                      value={field.value}
                      onAccept={(value) => field.onChange(value)}
                      onBlur={field.onBlur}
                      className="flex h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:placeholder:text-neutral-400 dark:focus:border-primary-400 dark:focus:ring-primary-400/20"
                      placeholder="000.000.000-00"
                    />
                  )}
                />
                {errors.cpf ? <p className="text-xs text-red-600 dark:text-red-400">{errors.cpf.message}</p> : null}
              </div>

              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="summary">Resumo profissional</Label>
                <Textarea id="summary" placeholder="Resumo das principais competências" {...register("summary")} />
                {errors.summary ? <p className="text-xs text-red-600 dark:text-red-400">{errors.summary.message}</p> : null}
              </div>

              <div className="sm:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Experiências profissionais</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendExperience({ company: "", role: "", period: "", description: "" })}
                    className="flex items-center gap-2"
                  >
                    <FiPlus className="h-4 w-4" />
                    Adicionar experiência
                  </Button>
                </div>

                {experienceFields.map((field, index) => (
                  <Card key={field.id} className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Experiência {index + 1}
                      </h4>
                      {experienceFields.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExperience(index)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor={`experiences.${index}.company`}>Empresa</Label>
                        <Input
                          id={`experiences.${index}.company`}
                          placeholder="Nome da empresa"
                          {...register(`experiences.${index}.company`)}
                        />
                        {errors.experiences?.[index]?.company && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.experiences[index].company.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`experiences.${index}.role`}>Cargo</Label>
                        <Input
                          id={`experiences.${index}.role`}
                          placeholder="Cargo ocupado"
                          {...register(`experiences.${index}.role`)}
                        />
                        {errors.experiences?.[index]?.role && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.experiences[index].role.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`experiences.${index}.period`}>Período</Label>
                        <Input
                          id={`experiences.${index}.period`}
                          placeholder="Ex: Jan 2020 - Dez 2022"
                          {...register(`experiences.${index}.period`)}
                        />
                        {errors.experiences?.[index]?.period && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.experiences[index].period.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor={`experiences.${index}.description`}>Descrição</Label>
                        <Textarea
                          id={`experiences.${index}.description`}
                          placeholder="Descreva suas responsabilidades e conquistas"
                          {...register(`experiences.${index}.description`)}
                        />
                        {errors.experiences?.[index]?.description && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.experiences[index].description.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}

                {errors.experiences && typeof errors.experiences === "object" && "message" in errors.experiences && (
                  <p className="text-xs text-red-600 dark:text-red-400">{errors.experiences.message}</p>
                )}
              </div>

              <div className="sm:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Formações acadêmicas</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendEducation({ institution: "", course: "", period: "", description: "" })}
                    className="flex items-center gap-2"
                  >
                    <FiPlus className="h-4 w-4" />
                    Adicionar formação
                  </Button>
                </div>

                {educationFields.map((field, index) => (
                  <Card key={field.id} className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Formação {index + 1}
                      </h4>
                      {educationFields.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEducation(index)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor={`education.${index}.institution`}>Instituição</Label>
                        <Input
                          id={`education.${index}.institution`}
                          placeholder="Nome da instituição"
                          {...register(`education.${index}.institution`)}
                        />
                        {errors.education?.[index]?.institution && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.education[index].institution.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`education.${index}.course`}>Curso</Label>
                        <Input
                          id={`education.${index}.course`}
                          placeholder="Nome do curso"
                          {...register(`education.${index}.course`)}
                        />
                        {errors.education?.[index]?.course && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.education[index].course.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`education.${index}.period`}>Período</Label>
                        <Input
                          id={`education.${index}.period`}
                          placeholder="Ex: 2018 - 2022"
                          {...register(`education.${index}.period`)}
                        />
                        {errors.education?.[index]?.period && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.education[index].period.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor={`education.${index}.description`}>Descrição</Label>
                        <Textarea
                          id={`education.${index}.description`}
                          placeholder="Descreva o curso e conquistas acadêmicas"
                          {...register(`education.${index}.description`)}
                        />
                        {errors.education?.[index]?.description && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            {errors.education[index].description.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}

                {errors.education && typeof errors.education === "object" && "message" in errors.education && (
                  <p className="text-xs text-red-600 dark:text-red-400">{errors.education.message}</p>
                )}
              </div>

              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="skills">Habilidades</Label>
                <Input id="skills" placeholder="Ex: Figma, React, SQL" {...register("skills")} />
                {errors.skills ? <p className="text-xs text-red-600 dark:text-red-400">{errors.skills.message}</p> : null}
              </div>

              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="image">Foto do candidato</Label>
                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition-colors file:cursor-pointer file:border-0 file:bg-primary-50 file:px-3 file:py-1 file:text-sm file:text-primary-700 file:transition-colors hover:file:bg-primary-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:file:bg-primary-900/20 dark:file:text-primary-400 dark:hover:file:bg-primary-900/30"
                  {...register("image")}
                  onChange={handleImage}
                />
              </div>
            </div>

            {preview ? (
              <Card className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <p className="text-sm text-neutral-700 dark:text-neutral-300">Pré-visualização da imagem</p>
                <img src={preview} alt="Preview do candidato" className="mt-4 h-48 w-full rounded-lg object-cover" />
              </Card>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? "Salvando..." : "Salvar currículo"}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
