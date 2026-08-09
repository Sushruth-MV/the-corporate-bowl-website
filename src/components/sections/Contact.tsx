import { useState, cloneElement, type FormEvent, type ReactElement } from "react";
import { MdOutlineCall, MdOutlineLocationOn, MdOutlineChatBubbleOutline } from "react-icons/md";
import { content } from "../../data/content";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";

/**
 * Contact
 * --------
 * Quote-request section, wired to Netlify Forms.
 *
 * How it works: Netlify scans the built HTML at deploy time for a form
 * with `data-netlify="true"`, so a static hidden copy of this form lives
 * in index.html (see public/_forms.html... actually simplest: Netlify
 * needs the form markup present in the deployed HTML output, which is
 * why the hidden `form-name` input below is required). Submissions then
 * show up in the Netlify dashboard under Site → Forms, where email
 * notifications can be configured — no backend code needed.
 *
 * IMPORTANT: after connecting this repo to Netlify, do one test
 * submission on the live site to confirm it appears in the dashboard.
 *
 * Validation runs client-side before the fetch fires, so a bad phone/email
 * format never leaves the browser — each field shows its own inline error
 * instead of relying on the browser's native validation bubble.
 */

type FieldErrors = Partial<Record<"name" | "phone" | "email" | "company" | "employees" | "service", string>>;

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = (data.get("name") as string)?.trim();
  const phone = (data.get("phone") as string)?.trim();
  const email = (data.get("email") as string)?.trim();
  const company = (data.get("company") as string)?.trim();
  const employees = data.get("employees") as string;
  const service = data.get("service") as string;

  if (!name) errors.name = "Please enter your name.";

  if (!phone) errors.phone = "Please enter a phone number.";
  else if (!/^[0-9+\-\s()]{7,15}$/.test(phone)) errors.phone = "Enter a valid phone number.";

  if (!email) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";

  if (!company) errors.company = "Please enter your company name.";
  if (!employees) errors.employees = "Please select a range.";
  if (!service) errors.service = "Please select a service.";

  return errors;
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const fieldErrors = validate(data);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    const encoded = new URLSearchParams();
    data.forEach((value, key) => encoded.append(key, value.toString()));

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
      setError(false);
    } catch {
      setError(true);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28 scroll-mt-24">
      <div aria-hidden="true" className="glow-blob absolute left-1/4 -top-10 h-96 w-96 rounded-full bg-olive/10" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Eyebrow>{content.contactSection.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight text-charcoal">
            {content.contactSection.heading}
          </h2>
          <p className="mt-4 text-lg text-charcoal-soft leading-relaxed">
            {content.contactSection.subheading}
          </p>

          <ul className="mt-8 space-y-4">
            <li className="group flex items-center gap-3">
              <span className="h-10 w-10 rounded-full bg-olive/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-olive group-hover:scale-110">
                <MdOutlineCall size={16} className="text-olive-dark transition-colors group-hover:text-cream-50" />
              </span>
              <a href={`tel:${content.contact.phone}`} className="font-medium text-charcoal">
                {content.contact.phoneDisplay}
              </a>
            </li>
            <li className="group flex items-center gap-3">
              <span className="h-10 w-10 rounded-full bg-olive/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-olive group-hover:scale-110">
                <MdOutlineChatBubbleOutline size={16} className="text-olive-dark transition-colors group-hover:text-cream-50" />
              </span>
              <a
                href={content.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-charcoal"
              >
                WhatsApp Us Directly
              </a>
            </li>
            <li className="group flex items-center gap-3">
              <span className="h-10 w-10 rounded-full bg-olive/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-olive group-hover:scale-110">
                <MdOutlineLocationOn size={16} className="text-olive-dark transition-colors group-hover:text-cream-50" />
              </span>
              <span className="font-medium text-charcoal">{content.contact.address}</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl border border-olive/30 bg-olive/5 p-10 text-center">
              <h3 className="font-display text-2xl text-charcoal">Enquiry received</h3>
              <p className="mt-2 text-charcoal-soft">{content.contactSection.responseTime}</p>
            </div>
          ) : (
            <form
              name="enquiry"
              method="POST"
              data-netlify="true"
              netlify-honeypot="company-website"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-charcoal/10 bg-cream-50 p-7 sm:p-9 space-y-5 shadow-[0_16px_48px_-16px_rgba(33,30,23,0.2)]"
            >
              {/* Required so Netlify's build-time HTML scan detects this form */}
              <input type="hidden" name="form-name" value="enquiry" />
              {/* Honeypot spam trap — hidden from real users via CSS, bots fill it in */}
              <input
                type="text"
                name="company-website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Your Name" htmlFor="name" error={errors.name}>
                  <input id="name" name="name" type="text" className={inputClasses(!!errors.name)} />
                </Field>
                <Field label="Phone Number" htmlFor="phone" error={errors.phone}>
                  <input id="phone" name="phone" type="tel" className={inputClasses(!!errors.phone)} />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Email Address" htmlFor="email" error={errors.email}>
                  <input id="email" name="email" type="email" className={inputClasses(!!errors.email)} />
                </Field>
                <Field label="Company Name" htmlFor="company" error={errors.company}>
                  <input id="company" name="company" type="text" className={inputClasses(!!errors.company)} />
                </Field>
              </div>

              <Field label="Estimated Employee Count" htmlFor="employees" error={errors.employees}>
                <select
                  id="employees"
                  name="employees"
                  className={inputClasses(!!errors.employees)}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select range...
                  </option>
                  {content.contactSection.employeeRanges.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Service Required" htmlFor="service" error={errors.service}>
                <select id="service" name="service" className={inputClasses(!!errors.service)} defaultValue="">
                  <option value="" disabled>
                    Select service...
                  </option>
                  {content.contactSection.serviceOptions.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Additional Notes" htmlFor="notes">
                <textarea id="notes" name="notes" rows={4} className={inputClasses(false)} />
              </Field>

              <Button type="submit" variant="primary" withArrow className="w-full">
                Submit Enquiry
              </Button>
              <p className="text-xs text-charcoal-soft/60 text-center">
                {content.contactSection.responseTime}
              </p>
              {error && (
                <p className="text-xs text-clay-dark text-center">
                  Something went wrong sending your enquiry — please call or WhatsApp us
                  directly instead.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/50 outline-none transition-colors ${
    hasError
      ? "border-clay-dark focus:border-clay-dark focus:ring-2 focus:ring-clay-dark/20"
      : "border-charcoal/20 focus:border-olive focus:ring-2 focus:ring-olive/20"
  }`;
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactElement<{ "aria-invalid"?: boolean; "aria-describedby"?: string }>;
}) {
  const errorId = `${htmlFor}-error`;

  return (
    <div>
      <label htmlFor={htmlFor} className="block text-xs font-medium text-charcoal-soft mb-1.5">
        {label}
      </label>
      {cloneElement(children, {
        "aria-invalid": !!error,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-clay-dark">
          {error}
        </p>
      )}
    </div>
  );
}
