"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CTAButton } from "@/components/common/cta-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactSchema,
  customerTypeOptions,
  serviceOptions,
  type ContactFormValues,
} from "@/lib/validators/contact";
import { buildQuoteWhatsAppMessage, getWhatsAppHref } from "@/lib/contact";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const selectClassName =
  "h-11 w-full rounded-2xl border border-border bg-white px-4 text-base text-foreground";

const defaultContactValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  city: "",
  state: "",
  customerType: "residencial",
  averageBill: "",
  service: serviceOptions[0],
  message: "",
  company: "",
  privacyAccepted: false,
  sourceUrl: "",
};

type ContactFormProps = {
  formId?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  submitLabel?: string;
  secondaryCtaLabel?: string;
  submitMicrocopy?: string;
  projectPrefillNote?: string;
  successMessage?: string;
  initialValues?: Partial<ContactFormValues>;
};

export function ContactForm({
  formId,
  eyebrow = "Solicitud",
  title = "Cotiza tu proyecto solar",
  description =
    "Dejanos tus datos para revisar tu recibo CFE, tu ciudad y el servicio que necesitas.",
  submitLabel = "Enviar por WhatsApp",
  secondaryCtaLabel,
  submitMicrocopy,
  projectPrefillNote,
  successMessage =
    "Se abrio WhatsApp con tu solicitud precargada. Revisa el mensaje y envialo para continuar.",
  initialValues,
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [submitMessage, setSubmitMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaultContactValues,
  });

  useEffect(() => {
    setValue("sourceUrl", window.location.href);
  }, [setValue]);

  useEffect(() => {
    if (!initialValues) {
      return;
    }

    reset({
      ...defaultContactValues,
      ...initialValues,
      sourceUrl: window.location.href,
    });
  }, [initialValues, reset]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("idle");
    setSubmitMessage("");
    setIsSubmitting(true);

    try {
      const message = buildQuoteWhatsAppMessage(values);
      const whatsappHref = getWhatsAppHref(message);
      // With noopener, window.open returns null even when the new tab opened.
      // Obtain the blank tab first so only a blocked popup uses the fallback.
      const popup = window.open("about:blank", "_blank");
      if (popup) popup.opener = null;

      window.gtag?.("event", "generate_lead", {
        event_category: "contact",
        event_label: values.service,
      });

      if (popup) {
        popup.location.replace(whatsappHref);
      } else {
        window.location.assign(whatsappHref);
      }

      setSubmitState("success");
      setSubmitMessage(successMessage);
      reset({
        ...defaultContactValues,
        sourceUrl: window.location.href,
      });
    } catch {
      setSubmitState("error");
      setSubmitMessage(
        "No fue posible abrir WhatsApp. Verifica tu conexion e intenta de nuevo.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={formId}
      className="rounded-[28px] border border-border bg-card p-6 shadow-sm lg:p-8"
    >
      <div className="space-y-3">
        <p className="field-label text-primary">{eyebrow}</p>
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          {description}
        </p>
      </div>

      <form className="mt-8 grid gap-7" onSubmit={handleSubmit(onSubmit)}>
        <section className="grid gap-4 border-t border-border pt-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <p className="field-label text-primary">Datos de contacto</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" {...register("name")} />
            {errors.name ? (
              <p className="text-sm text-rose-500">{errors.name.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Telefono</Label>
            <Input id="phone" {...register("phone")} />
            {errors.phone ? (
              <p className="text-sm text-rose-500">{errors.phone.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Correo</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email ? (
              <p className="text-sm text-rose-500">{errors.email.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">Ciudad / colonia</Label>
            <Input id="city" {...register("city")} />
            {errors.city ? (
              <p className="text-sm text-rose-500">{errors.city.message}</p>
            ) : null}
          </div>
        </section>

        <section className="grid gap-4 border-t border-border pt-6 md:grid-cols-2">
          <div className="space-y-3 md:col-span-2">
            <p className="field-label text-primary">Datos del proyecto</p>
            {projectPrefillNote ? (
              <p className="text-sm leading-7 text-muted-foreground">
                {projectPrefillNote}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">Estado</Label>
            <Input id="state" {...register("state")} />
            {errors.state ? (
              <p className="text-sm text-rose-500">{errors.state.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerType">Tipo de inmueble</Label>
            <select
              id="customerType"
              className={selectClassName}
              {...register("customerType")}
            >
              {customerTypeOptions.map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>
            {errors.customerType ? (
              <p className="text-sm text-rose-500">{errors.customerType.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">Servicio requerido</Label>
            <select id="service" className={selectClassName} {...register("service")}>
              {serviceOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p className="text-sm text-rose-500">{errors.service.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="averageBill">Recibo CFE aproximado</Label>
            <Input
              id="averageBill"
              placeholder="Ej. $4,800 MXN"
              {...register("averageBill")}
            />
            {errors.averageBill ? (
              <p className="text-sm text-rose-500">{errors.averageBill.message}</p>
            ) : null}
          </div>
        </section>

        <section className="grid gap-4 border-t border-border pt-6">
          <div>
            <p className="field-label text-primary">Mensaje adicional</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Mensaje opcional</Label>
            <Textarea
              id="message"
              placeholder="Comparte mas contexto sobre tu proyecto si lo consideras necesario."
              {...register("message")}
            />
            {errors.message ? (
              <p className="text-sm text-rose-500">{errors.message.message}</p>
            ) : null}
          </div>
        </section>

        <input type="hidden" tabIndex={-1} autoComplete="off" {...register("company")} />
        <input type="hidden" {...register("sourceUrl")} />

        <section className="grid gap-4 border-t border-border pt-6">
          <label className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 border-border"
              {...register("privacyAccepted")}
            />
            <span>
              Acepto el tratamiento de mis datos conforme al{" "}
              <a href="/privacidad" className="font-medium text-foreground underline">
                aviso de privacidad
              </a>
              .
            </span>
          </label>
          {errors.privacyAccepted ? (
            <p className="text-sm text-rose-500">{errors.privacyAccepted.message}</p>
          ) : null}
        </section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Abriendo WhatsApp..." : submitLabel}
          </Button>
          {secondaryCtaLabel ? (
            <CTAButton href={getWhatsAppHref()} external variant="outline">
              {secondaryCtaLabel}
            </CTAButton>
          ) : null}
        </div>

        {submitMicrocopy ? (
          <p className="text-sm leading-7 text-muted-foreground">{submitMicrocopy}</p>
        ) : null}
      </form>

      {submitState !== "idle" ? (
        <div
          className={`mt-6 rounded-2xl border p-4 text-sm leading-7 ${
            submitState === "success"
              ? "border-success/20 bg-success/10 text-foreground"
              : "border-rose-300 bg-rose-50 text-rose-700"
          }`}
        >
          {submitMessage}
        </div>
      ) : null}
    </section>
  );
}
