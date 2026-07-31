import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { submitFeedback } from "@/lib/feedback.functions";

export const Route = createFileRoute("/feedback")({
  component: FeedbackPage,
});

function FeedbackPage() {
  const submitFn = useServerFn(submitFeedback);
  const [form, setForm] = useState({
    name: "",
    email: "",
    orderNumber: "",
    rating: 5,
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await submitFn({ data: form });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit feedback.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <SiteShell>
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
          <p className="font-editorial text-3xl text-charcoal">Thank you.</p>
          <p className="mt-3 max-w-sm text-sm text-charcoal/60">
            Your feedback helps us improve. We read every message.
          </p>
          <Link to="/shop" className="btn-ghost mt-8">
            Back to shop
          </Link>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className="px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-lg">
          <p className="eyebrow">Support</p>
          <h1 className="font-editorial mt-3 text-[2rem] text-charcoal md:text-5xl">Feedback & reviews</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-charcoal/60">
            Tell us about your experience. Your review may be featured on our site (with permission).
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-[11px] tracking-[0.16em] text-charcoal/55 uppercase">
                Rating
              </span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, rating: n }))}
                    className={`min-h-11 min-w-11 rounded-full border text-sm transition-colors ${
                      form.rating >= n
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-hairline text-charcoal/50"
                    }`}
                    aria-label={`${n} stars`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </label>

            <Field label="Name" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} required />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm((f) => ({ ...f, email: v }))}
              required
            />
            <Field
              label="Order number (optional)"
              value={form.orderNumber}
              onChange={(v) => setForm((f) => ({ ...f, orderNumber: v }))}
              placeholder="IMP-000001"
            />
            <label className="block">
              <span className="mb-2 block text-[11px] tracking-[0.16em] text-charcoal/55 uppercase">
                Your message
              </span>
              <textarea
                value={form.message}
                required
                rows={5}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full resize-none rounded-2xl border border-hairline bg-transparent px-5 py-4 text-base text-charcoal outline-none focus:border-charcoal/30"
                placeholder="What did you love? What could be better?"
              />
            </label>

            {error && (
              <p className="rounded-lg border border-clay/30 bg-clay/5 px-4 py-3 text-sm text-clay">{error}</p>
            )}

            <button type="submit" className="btn-luxury w-full" disabled={loading}>
              {loading ? "Sending…" : "Submit feedback"}
            </button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] tracking-[0.16em] text-charcoal/55 uppercase">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full border border-hairline bg-transparent px-5 py-3.5 text-base text-charcoal outline-none focus:border-charcoal/30"
      />
    </label>
  );
}
