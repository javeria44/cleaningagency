import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { cleaningServices, propertyTypes, quoteRequestSchema, type QuoteRequest } from "@/lib/quote-schema";

export function QuoteForm() {
  const [form, setForm] = useState<QuoteRequest>({
    full_name: "",
    email: "",
    phone: "",
    service_required: "Residential Cleaning",
    property_type: "Residential",
    address: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteRequest, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function update<K extends keyof QuoteRequest>(key: K, value: QuoteRequest[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validated = quoteRequestSchema.safeParse(form);
    if (!validated.success) {
      const fieldErrors: Partial<Record<keyof QuoteRequest, string>> = {};
      validated.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (typeof key === "string" && key in form && !fieldErrors[key as keyof QuoteRequest]) {
          fieldErrors[key as keyof QuoteRequest] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("sending");
    const { error } = await supabase.from("quote_requests").insert(validated.data);
    if (error) {
      setStatus("error");
      return;
    }

    setStatus("sent");
    setForm({
      full_name: "",
      email: "",
      phone: "",
      service_required: "Residential Cleaning",
      property_type: "Residential",
      address: "",
      message: "",
    });
  }

  const fieldClass = "h-12 rounded-sm border-border bg-background px-4 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-primary";
  const labelClass = "mb-2 block text-sm font-semibold text-foreground";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
      <label className="block" htmlFor="quote-name">
        <span className={labelClass}>Full name</span>
        <Input id="quote-name" name="full_name" autoComplete="name" maxLength={120} required className={fieldClass} placeholder="Your name" value={form.full_name} onChange={(event) => update("full_name", event.target.value)} aria-invalid={Boolean(errors.full_name)} />
        {errors.full_name && <span className="mt-1 block text-sm text-destructive">{errors.full_name}</span>}
      </label>
      <label className="block" htmlFor="quote-email">
        <span className={labelClass}>Email address</span>
        <Input id="quote-email" name="email" type="email" autoComplete="email" maxLength={254} required className={fieldClass} placeholder="you@example.com" value={form.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} />
        {errors.email && <span className="mt-1 block text-sm text-destructive">{errors.email}</span>}
      </label>
      <label className="block" htmlFor="quote-phone">
        <span className={labelClass}>Phone number</span>
        <Input id="quote-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} required className={fieldClass} placeholder="04xx xxx xxx" value={form.phone} onChange={(event) => update("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} />
        {errors.phone && <span className="mt-1 block text-sm text-destructive">{errors.phone}</span>}
      </label>
      <label className="block" htmlFor="quote-service">
        <span className={labelClass}>Service required</span>
        <select id="quote-service" name="service_required" className={fieldClass + " w-full"} value={form.service_required} onChange={(event) => update("service_required", event.target.value as QuoteRequest["service_required"])}>
          {cleaningServices.map((service) => <option key={service}>{service}</option>)}
        </select>
      </label>
      <label className="block" htmlFor="quote-property">
        <span className={labelClass}>Property type</span>
        <select id="quote-property" name="property_type" className={fieldClass + " w-full"} value={form.property_type} onChange={(event) => update("property_type", event.target.value as QuoteRequest["property_type"])}>
          {propertyTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
      </label>
      <label className="block sm:col-span-2" htmlFor="quote-address">
        <span className={labelClass}>Property address</span>
        <Input id="quote-address" name="address" autoComplete="street-address" maxLength={300} required className={fieldClass} placeholder="Street, suburb and postcode" value={form.address} onChange={(event) => update("address", event.target.value)} aria-invalid={Boolean(errors.address)} />
        {errors.address && <span className="mt-1 block text-sm text-destructive">{errors.address}</span>}
      </label>
      <label className="block sm:col-span-2" htmlFor="quote-message">
        <span className={labelClass}>Additional message <span className="font-normal text-muted-foreground">(optional)</span></span>
        <Textarea id="quote-message" name="message" maxLength={2000} rows={4} className="min-h-28 resize-y rounded-sm border-border bg-background px-4 py-3 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-primary" placeholder="Anything you would like us to know?" value={form.message} onChange={(event) => update("message", event.target.value)} />
      </label>

      {status === "sent" && (
        <div role="status" className="flex items-start gap-3 border border-accent bg-secondary px-4 py-3 text-sm text-secondary-foreground sm:col-span-2">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span><strong>Request received.</strong> Your details have been sent to MAW SERVICES PTY LTD.</span>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive sm:col-span-2">
          We couldn’t send your request just now. Please try again or call <a className="font-semibold underline" href="tel:0414076006">0414 076 006</a>.
        </div>
      )}
      <div className="flex flex-col items-start gap-4 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">Your details are used only to respond to this cleaning enquiry.</p>
        <Button type="submit" disabled={status === "sending"} className="h-12 min-w-48 rounded-sm px-6">
          {status === "sending" ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
          {status === "sending" ? "Sending request" : "Submit request"}
        </Button>
      </div>
    </form>
  );
}