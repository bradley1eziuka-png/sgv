import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ArrowRight, PhoneCall } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";

// Options mirror the service catalog so service pages can preselect their service.
const whatOptions = [...services.map((s) => s.title), "Other"];

interface EstimateFormProps {
  variant?: "hero" | "inline";
  title?: string;
  subtitle?: string;
  defaultWhat?: string;
}

// "unavailable" = no submission endpoint is configured yet (see business.formEndpoint)
type Status = "idle" | "submitting" | "success" | "unavailable" | "error";

export function EstimateForm({
  variant = "inline",
  title = "Request a Junk Removal Quote",
  subtitle = "Tell us what you need removed and we'll help you get started.",
  defaultWhat,
}: EstimateFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [what, setWhat] = useState(defaultWhat ?? "");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // PENDING INTEGRATION: no submission endpoint is configured for
    // SGV Junk Removal yet. Rather than faking a success message (which would
    // silently drop customer leads), tell the visitor to call. Set
    // VITE_FORM_ENDPOINT to the business's own form endpoint to enable it.
    if (!business.formEndpoint) {
      setStatus("unavailable");
      return;
    }
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch(business.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={[
          "flex flex-col items-center justify-center rounded-2xl border border-border bg-card text-center shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
          variant === "hero" ? "p-8 lg:p-10" : "p-8 lg:p-12",
        ].join(" ")}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent-ink">
          <CheckCircle2 className="h-8 w-8" strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
          Request received!
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thanks for reaching out. {business.name} will follow up with you to go
          over your request.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setWhat("");
          }}
          className="mt-5 text-sm font-semibold text-accent-ink hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div
      className={[
        "rounded-2xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
        variant === "hero" ? "p-6 lg:p-7" : "p-7 lg:p-9",
      ].join(" ")}
    >
      <div className="mb-5">
        <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      </div>
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3.5">
        <Field label="Full Name" htmlFor="est-name" required>
          <input
            id="est-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className={inputClass}
          />
        </Field>
        <Field label="Phone Number" htmlFor="est-phone" required>
          <input
            id="est-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(555) 123-4567"
            className={inputClass}
          />
        </Field>
        <Field label="What Do You Need?" htmlFor="est-what" required>
          <select
            id="est-what"
            name="what"
            required
            value={what}
            onChange={(e) => setWhat(e.target.value)}
            className={[inputClass, "appearance-none bg-card"].join(" ")}
          >
            <option value="" disabled>
              Select an option…
            </option>
            {whatOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project Details" htmlFor="est-details" optional>
          <textarea
            id="est-details"
            name="details"
            rows={3}
            placeholder="Tell us about the items, space, or delivery you need help with…"
            className={[inputClass, "resize-none"].join(" ")}
          />
        </Field>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-accent mt-1 flex items-center justify-center gap-2 px-5 py-3 text-sm disabled:opacity-80"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} />{" "}
              Sending…
            </>
          ) : (
            <>
              {business.quoteLabel}{" "}
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </>
          )}
        </button>
        {(status === "unavailable" || status === "error") && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-accent/50 bg-accent/10 p-3 text-[13px] leading-relaxed text-foreground"
          >
            <PhoneCall
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
              strokeWidth={2.4}
            />
            <p>
              {status === "unavailable"
                ? "Online quote requests aren't available just yet."
                : "We couldn't send your request."}{" "}
              Please call{" "}
              <a href={business.phoneHref} className="font-bold underline">
                {business.phone}
              </a>{" "}
              and we'll get you a quote.
            </p>
          </div>
        )}
        <p className="text-center text-[11px] leading-relaxed text-muted-foreground/80">
          Share a few details and we'll help you figure out the next step.
        </p>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/30";

function Field({
  label,
  htmlFor,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-foreground">
        {label}
        {required && <span className="ml-1 text-accent-ink">*</span>}
        {optional && (
          <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">
            (optional)
          </span>
        )}
      </span>
      {children}
    </label>
  );
}
