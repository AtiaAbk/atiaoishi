"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  FileText,
  Mail,
  ScanSearch,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE_DATA } from "@/data/profile";
import {
  PAYMENT_METHODS,
  RESOURCE_ITEMS,
  SERVICE_OFFERINGS,
  type ResourceItem,
  type ServiceOffering,
} from "@/data/services";

function ServiceIcon({ iconKey }: { iconKey: ServiceOffering["iconKey"] }) {
  switch (iconKey) {
    case "security":
      return <ShieldCheck className="h-5 w-5" />;
    case "ai":
      return <BrainCircuit className="h-5 w-5" />;
    case "systems":
      return <Server className="h-5 w-5" />;
    case "data":
      return <ScanSearch className="h-5 w-5" />;
  }
}

interface ActiveOrderTarget {
  kind: "Service Order" | "Resource Purchase";
  title: string;
  priceLabel: string;
}

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [orderTarget, setOrderTarget] = useState<ActiveOrderTarget | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openOrderModal = (target: ActiveOrderTarget) => {
    setOrderTarget(target);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderTarget) return;

    const subject = encodeURIComponent(
      `[${orderTarget.kind}] ${orderTarget.title} — ${name || "Client"}`
    );
    const body = encodeURIComponent(
      [
        `Item: ${orderTarget.title} (${orderTarget.priceLabel})`,
        `Type: ${orderTarget.kind}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Preferred Payment: ${paymentMethod}`,
        "",
        "Project / Request Details:",
        details || "(No additional notes)",
      ].join("\n")
    );

    window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleResourceAction = (item: ResourceItem) => {
    if (item.isFree && item.downloadUrl) {
      const link = document.createElement("a");
      link.href = item.downloadUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    openOrderModal({
      kind: "Resource Purchase",
      title: item.title,
      priceLabel: item.priceLabel,
    });
  };

  return (
    <section id="services" className="relative pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Services"
            title="Services & Resources"
            subtitle="Order security audits, AI/ML prototypes, systems setup, or request downloadable engineering resources."
          />

          <a
            href={`mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent("Custom Service Inquiry")}`}
            className="inline-flex items-center gap-2 self-start rounded-full border border-portfolio-border bg-portfolio-secondary px-4 py-2 text-xs font-medium text-portfolio-text transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/60 hover:text-white sm:self-auto"
          >
            <Mail className="h-3.5 w-3.5 text-portfolio-lavender" />
            <span>Custom Quote</span>
          </a>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICE_OFFERINGS.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card group flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-1 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-portfolio-primary/25 bg-portfolio-primary/15 text-portfolio-lavender transition-all duration-200 group-hover:border-portfolio-primary/55 group-hover:shadow-[0_0_20px_-6px_rgba(214,62,56,0.55)]">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
                    <div>
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.1em] text-portfolio-lavender uppercase">
                        {service.category}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-portfolio-text">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {service.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-portfolio-primary/40 bg-portfolio-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-portfolio-lavender">
                      <Sparkles className="h-3 w-3" />
                      Popular
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-portfolio-muted">
                  {service.tagline}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-portfolio-text/90 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                <div>
                  <p className="font-heading text-lg font-extrabold text-portfolio-text">
                    {service.priceLabel}
                  </p>
                  <p className="inline-flex items-center gap-1 font-mono text-[11px] text-portfolio-muted">
                    <Clock className="h-3 w-3 text-portfolio-sky" />
                    Delivery: {service.turnaround}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openOrderModal({
                      kind: "Service Order",
                      title: service.title,
                      priceLabel: service.priceLabel,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-portfolio-primary px-5 py-2.5 text-xs font-semibold text-white shadow-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e04b42] sm:text-sm"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Order Service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Downloadable Resources & Digital Packs */}
        <div className="mt-16 border-t border-white/[0.06] pt-14">
          <SectionHeader
            eyebrow="Resources"
            title="Downloads & Digital Packs"
            subtitle="Free verified documents and practical engineering guides available on request."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card flex flex-col justify-between rounded-2xl p-5 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-portfolio-border bg-portfolio-bg/80 text-portfolio-lavender">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        item.isFree
                          ? "border border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                          : "border border-portfolio-primary/35 bg-portfolio-primary/15 text-portfolio-lavender"
                      }`}
                    >
                      {item.priceLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-base font-bold text-portfolio-text">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10.5px] text-portfolio-muted">
                    {item.format}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-portfolio-muted">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleResourceAction(item)}
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    item.isFree
                      ? "border border-portfolio-border bg-portfolio-bg/80 text-portfolio-text hover:border-portfolio-primary/60 hover:text-white"
                      : "border border-portfolio-primary/45 bg-portfolio-primary/15 text-portfolio-lavender hover:bg-portfolio-primary hover:text-white"
                  }`}
                >
                  {item.isFree ? (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Free</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-3.5 w-3.5" />
                      <span>Pay / Request</span>
                    </>
                  )}
                </button>
              </motion.article>
            ))}
          </div>

          <p className="mt-5 text-xs text-portfolio-muted/80">
            Note: Direct orders and paid resource requests open a pre-filled confirmation email to{" "}
            <span className="font-mono text-portfolio-text">{PROFILE_DATA.email}</span> so payment
            (bKash / Nagad / Bank / Card) is confirmed safely with zero hidden fees.
          </p>
        </div>
      </div>

      {/* Order & Payment Request Modal */}
      <AnimatePresence>
        {orderTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOrderTarget(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={orderTarget.title}
              className="surface-card relative w-full max-w-lg rounded-2xl p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setOrderTarget(null)}
                aria-label="Close order modal"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-bg/80 text-portfolio-muted transition hover:border-portfolio-primary hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-portfolio-primary/35 bg-portfolio-primary/15 px-3 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-portfolio-lavender uppercase">
                {orderTarget.kind}
              </span>
              <h3 className="mt-2.5 pr-8 font-heading text-xl font-bold text-portfolio-text">
                {orderTarget.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-portfolio-muted">
                Pricing: <span className="text-portfolio-text">{orderTarget.priceLabel}</span>
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <p className="font-semibold">Email draft opened!</p>
                  <p className="mt-1 text-xs text-emerald-100/85">
                    Send the pre-filled email to <span className="font-mono">{PROFILE_DATA.email}</span> to
                    confirm delivery and payment instructions ({paymentMethod}).
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-portfolio-text">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rafiq Ahmed"
                        className="mt-1.5 w-full rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-3.5 py-2 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-portfolio-text">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-3.5 py-2 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-portfolio-text">
                      Preferred Payment Method
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {PAYMENT_METHODS.map((method) => {
                        const active = paymentMethod === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                              active
                                ? "border-portfolio-primary bg-portfolio-primary/15 text-white"
                                : "border-portfolio-border bg-portfolio-bg/70 text-portfolio-muted hover:border-portfolio-primary/45 hover:text-white"
                            }`}
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-portfolio-text">
                      Project / Order Details
                    </label>
                    <textarea
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Briefly describe your target URL, dataset, timeline, or question..."
                      className="mt-1.5 w-full resize-y rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-3.5 py-2 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-portfolio-primary px-6 py-2.5 text-sm font-semibold text-white shadow-accent transition duration-200 hover:bg-[#e04b42]"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Proceed to Order Request</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
