import { useRef, useState } from "react";
import { ArrowUpRight, Loader2, CheckCircle2 } from "lucide-react";
import { deliverCorporateForm } from "@/lib/web3forms";
import { Button } from "@/components/ui/button";
export type FieldSpec = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "date";
  required?: boolean;
  options?: string[];
  hint?: string;
  half?: boolean;
  autoComplete?: string;
  placeholder?: string;
};
export function Web3Form({
  fields,
  subject,
  submitLabel = "Envoyer",
  consentLabel,
  hiddenFields,
}: {
  fields: FieldSpec[];
  subject: string;
  submitLabel?: string;
  consentLabel?: string;
  hiddenFields?: Record<string, string>;
}) {
  const sending = useRef(false);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (sending.current || !form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data["botcheck"]) return;
    sending.current = true;
    setState("loading");
    try {
      const r = await deliverCorporateForm(subject, data);
      setMessage(r.message);
      setState(r.ok ? "success" : "error");
      if (r.ok) form.reset();
    } catch {
      setMessage("L’envoi est indisponible. Contactez-nous par téléphone ou WhatsApp.");
      setState("error");
    } finally {
      sending.current = false;
    }
  }
  if (state === "success")
    return (
      <div role="status" className="form-success">
        <CheckCircle2 />
        <h2>Demande envoyée</h2>
        <p>{message}</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="contact-form">
      <div className="sr-only" aria-hidden>
        <input name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>
      {Object.entries(hiddenFields ?? {}).map(([k, v]) => (
        <input type="hidden" key={k} name={k} value={v} />
      ))}
      <div className="form-grid">
        {fields.map((f) => (
          <div key={f.name} className={f.half ? "form-field" : "form-field form-field-wide"}>
            <label htmlFor={`f-${f.name}`}>
              {f.label}
              {f.required && <span> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea
                id={`f-${f.name}`}
                name={f.name}
                required={f.required}
                placeholder={f.placeholder}
                rows={5}
                maxLength={5000}
              />
            ) : f.type === "select" ? (
              <select id={`f-${f.name}`} name={f.name} required={f.required} defaultValue="">
                <option value="">Choisir…</option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={`f-${f.name}`}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                maxLength={500}
              />
            )}{" "}
            {f.hint && <small>{f.hint}</small>}
          </div>
        ))}
      </div>
      <label className="form-consent">
        <input type="checkbox" name="consentement" required />
        {consentLabel ?? "J’accepte que KONFORTECH BÉNIN me contacte au sujet de ma demande."}
      </label>
      {state === "error" && (
        <p role="alert" className="form-error">
          {message}
        </p>
      )}
      <Button size="lg" type="submit" disabled={state === "loading"}>
        {state === "loading" ? (
          <>
            <Loader2 className="animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowUpRight />
          </>
        )}
      </Button>
    </form>
  );
}
