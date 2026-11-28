import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Globe, MessageCircle, CheckCircle2, Instagram, Loader2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Button, Reveal } from "@/components/ui";
import { brand, services, industries } from "@/data/site";

type FormState = {
  business: string;
  name: string;
  phone: string;
  email: string;
  industry: string;
  services: string[];
  budget: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const budgets = ["Under ₹25,000 / month", "₹25,000 – ₹50,000 / month", "₹50,000 – ₹1,00,000 / month", "₹1,00,000+ / month", "One-time project"];

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.business.trim().length < 2) e.business = "Please enter your business name.";
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^\+?[\d\s-]{10,15}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.services.length === 0) e.services = "Select at least one service.";
  if (!f.consent) e.consent = "Please agree so we can contact you.";
  return e;
}

export default function Contact() {
  const [params] = useSearchParams();
  const preService = params.get("service");
  const prePackage = params.get("package");

  const initial = useMemo<FormState>(
    () => ({
      business: "",
      name: "",
      phone: "",
      email: "",
      industry: "",
      services: preService && services.some((s) => s.title === preService) ? [preService] : [],
      budget: "",
      message: prePackage ? `I am interested in the ${prePackage} package.` : "",
      consent: false,
    }),
    [preService, prePackage],
  );

  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleService = (title: string) =>
    set("services", form.services.includes(title) ? form.services.filter((s) => s !== title) : [...form.services, title]);

  const whatsappMessage = encodeURIComponent(
    [
      `Hi ${brand.name}, new business enquiry.`,
      ``,
      `Business: ${form.business}`,
      `Contact: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      form.industry ? `Industry: ${form.industry}` : null,
      `Services: ${form.services.join(", ")}`,
      form.budget ? `Budget: ${form.budget}` : null,
      form.message ? `` : null,
      form.message ? form.message : null,
    ]
      .filter((l) => l !== null)
      .join("\n"),
  );

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, source: "website", submittedAt: new Date().toISOString() }),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3.5 text-base text-studio placeholder:text-studio/30 sm:text-sm outline-none transition focus:border-story focus:ring-2 focus:ring-story/30";
  const labelCls = "mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-studio/60";
  const errCls = "mt-2 text-xs text-story-light";

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let&rsquo;s tell <span className="text-story">your story.</span>
          </>
        }
        text="Share a few details about your business and we will reply within one working day with ideas, examples from your industry and a suggested plan."
      />

      <section className="container-x grid gap-10 pb-24 lg:grid-cols-12">
        {/* Form */}
        <Reveal className="min-w-0 lg:col-span-7">
          <div className="card-surface p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                >
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-story/15 text-story">
                    <CheckCircle2 className="h-10 w-10" />
                  </span>
                  <h2 className="h-display mt-8 text-4xl sm:text-5xl">Thank you, {form.name.split(" ")[0]}.</h2>
                  <p className="mx-auto mt-4 max-w-md text-ash">
                    Your enquiry for <span className="text-studio">{form.business}</span> has been received. We will be in touch
                    within one working day. Want a faster reply? Continue the conversation on WhatsApp.
                  </p>
                  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button href={`https://wa.me/${brand.whatsapp}?text=${whatsappMessage}`}>Continue on WhatsApp</Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setForm(initial);
                        setStatus("idle");
                      }}
                    >
                      Send another enquiry
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-7">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="business" className={labelCls}>Business name *</label>
                      <input id="business" className={inputCls} placeholder="e.g. Spice Route Kitchen" value={form.business} onChange={(e) => set("business", e.target.value)} />
                      {errors.business && <p className={errCls}>{errors.business}</p>}
                    </div>
                    <div>
                      <label htmlFor="name" className={labelCls}>Your name *</label>
                      <input id="name" className={inputCls} placeholder="Contact person" value={form.name} onChange={(e) => set("name", e.target.value)} />
                      {errors.name && <p className={errCls}>{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelCls}>Phone / WhatsApp *</label>
                      <input id="phone" type="tel" className={inputCls} placeholder="+91 98765 43210" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                      {errors.phone && <p className={errCls}>{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className={labelCls}>Email *</label>
                      <input id="email" type="email" className={inputCls} placeholder="you@business.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                      {errors.email && <p className={errCls}>{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="industry" className={labelCls}>Industry</label>
                      <select id="industry" className={inputCls} value={form.industry} onChange={(e) => set("industry", e.target.value)}>
                        <option value="">Select industry</option>
                        {industries.map((i) => (
                          <option key={i.name} value={i.name}>{i.name}</option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="budget" className={labelCls}>Monthly budget</label>
                      <select id="budget" className={inputCls} value={form.budget} onChange={(e) => set("budget", e.target.value)}>
                        <option value="">Select a range</option>
                        {budgets.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <fieldset>
                    <legend className={labelCls}>Services required *</legend>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => {
                        const on = form.services.includes(s.title);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleService(s.title)}
                            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                              on ? "border-story bg-story text-white" : "border-white/10 text-studio/70 hover:border-story/60 hover:text-studio"
                            }`}
                          >
                            {s.title}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && <p className={errCls}>{errors.services}</p>}
                  </fieldset>

                  <div>
                    <label htmlFor="message" className={labelCls}>Tell us about your goals</label>
                    <textarea
                      id="message"
                      rows={5}
                      className={`${inputCls} resize-y`}
                      placeholder="What are you trying to achieve? Launch, more footfall, more enquiries, a stronger brand?"
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                    />
                  </div>

                  <label className="flex items-start gap-3 text-sm text-ash">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-white/20 bg-ink accent-[#b92332]"
                    />
                    <span>
                      I agree to be contacted by {brand.name} by phone, email or WhatsApp about this enquiry.
                      {errors.consent && <span className="block pt-1 text-story-light">{errors.consent}</span>}
                    </span>
                  </label>

                  {status === "error" && (
                    <p className="rounded-xl border border-story/40 bg-story/10 p-4 text-sm text-studio">
                      Something went wrong sending your enquiry. Please try again, or message us directly on WhatsApp.
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button type="submit" disabled={status === "sending"}>
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending
                        </>
                      ) : (
                        "Send enquiry"
                      )}
                    </Button>
                    <span className="text-xs text-studio/40">We reply within one working day.</span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Sidebar */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <Reveal delay={0.1}>
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent("Hi Rhythm StoryWorks, I would like to discuss a project.")}`}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-3xl bg-story p-8 text-white"
            >
              <div className="grain" />
              <MessageCircle className="h-9 w-9" />
              <h3 className="h-display mt-5 text-4xl">Prefer WhatsApp?</h3>
              <p className="mt-3 text-sm text-white/85">
                Message us directly and a real person from the team will reply, usually within the hour during business days.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                Open WhatsApp
                <span className="transition group-hover:translate-x-1">&rarr;</span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.15} className="card-surface p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">Reach us</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-story/10 text-story"><Mail className="h-4 w-4" /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-ash">Email</p>
                  <a href={`mailto:${brand.email}`} className="break-all font-medium text-studio hover:text-story">{brand.email}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-story/10 text-story"><Phone className="h-4 w-4" /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-ash">Phone</p>
                  {brand.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block font-medium text-studio hover:text-story">{p}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-story/10 text-story"><Globe className="h-4 w-4" /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-ash">Website</p>
                  <a href={brand.website} target="_blank" rel="noreferrer" className="break-all font-medium text-studio hover:text-story">{brand.websiteLabel}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-story/10 text-story"><Instagram className="h-4 w-4" /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-ash">Instagram</p>
                  <a href={brand.instagram} target="_blank" rel="noreferrer" className="font-medium text-studio hover:text-story">{brand.instagramHandle}</a>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="card-surface p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">What happens next</h3>
            <ol className="mt-6 space-y-4 text-sm">
              {[
                "We review your enquiry and look at your current presence.",
                "A 30-minute discovery call to understand your goals.",
                "You receive a proposal with ideas, timelines and pricing.",
              ].map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="font-display text-xl font-extrabold text-story">0{i + 1}</span>
                  <p className="pt-0.5 text-studio/85">{t}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
