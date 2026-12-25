"use client";

import React, { useMemo, useState } from "react";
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
  Sparkles,
  X,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE_DATA } from "@/data/profile";
import {
  GIG_CATEGORIES,
  PAYMENT_METHODS,
  RESOURCE_ITEMS,
  SERVICE_GIGS,
  type GigPackage,
  type ResourceItem,
  type ServiceGig,
} from "@/data/services";

function GigCoverIcon({ iconKey }: { iconKey: ServiceGig["iconKey"] }) {
  const cls = "h-12 w-12 text-white/25 transition-transform duration-300 group-hover:scale-110 group-hover:text-white/40";
  switch (iconKey) {
    case "security":
      return <ShieldCheck className={cls} />;
    case "ai":
      return <BrainCircuit className={cls} />;
    case "systems":
      return <Server className={cls} />;
    case "data":
      return <ScanSearch className={cls} />;
  }
}

interface ActiveOrderTarget {
  kind: "Gig Order" | "Resource Purchase" | "Custom Order";
  title: string;
  priceLabel: string;
  packages?: GigPackage[];
}

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [orderTarget, setOrderTarget] = useState<ActiveOrderTarget | null>(null);
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const visibleGigs = useMemo(() => {
    if (activeCategory === "All") return SERVICE_GIGS;
    return SERVICE_GIGS.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  const openGigOrder = (gig: ServiceGig) => {
    setSelectedPkgIndex(1); // Default to Standard package
    setOrderTarget({
      kind: "Gig Order",
      title: gig.title,
      priceLabel: gig.packages[1]?.price ?? gig.startingPrice,
      packages: gig.packages,
    });
    setSubmitted(false);
  };

  const activePackage = orderTarget?.packages?.[selectedPkgIndex] ?? null;
  const effectivePrice = activePackage?.price ?? orderTarget?.priceLabel ?? "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderTarget) return;

    const pkgLine = activePackage
      ? `Package: ${activePackage.name} (${activePackage.price} · ${activePackage.delivery})`
      : `Pricing: ${orderTarget.priceLabel}`;

    const subject = encodeURIComponent(
      `[${orderTarget.kind}] ${orderTarget.title} — ${name || "Client"}`
    );
    const body = encodeURIComponent(
      [
        `Item: ${orderTarget.title}`,
        pkgLine,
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
      window.open(item.downloadUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setSelectedPkgIndex(0);
    setOrderTarget({
      kind: "Resource Purchase",
      title: item.title,
      priceLabel: item.priceLabel,
    });
    setSubmitted(false);
  };

  return (
    <section id="services" className="relative scroll-mt-16 pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Services"
            title="Services & Gigs"
            subtitle="Browse focused engineering gigs with transparent packages—order directly or request a custom scope."
          />

          <button
            type="button"
            onClick={() => {
              setSelectedPkgIndex(0);
              setOrderTarget({
                kind: "Custom Order",
                title: "Custom Service / Project Order",
                priceLabel: "Custom Quote",
              });
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-2 self-start rounded-full border border-portfolio-primary/45 bg-portfolio-primary/15 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary hover:bg-portfolio-primary sm:self-auto"
          >
            <Mail className="h-3.5 w-3.5 text-portfolio-lavender" />
            <span>Custom Order</span>
          </button>
        </div>

        {/* Category Filter Pills (Fiverr/Upwork style) */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {GIG_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? "border-portfolio-primary bg-portfolio-primary text-white shadow-[0_8px_22px_-8px_rgba(214,62,56,0.75)]"
                    : "border-portfolio-border bg-portfolio-secondary/80 text-portfolio-muted hover:border-portfolio-primary/50 hover:text-white"
                }`}
              >
                {category === "All" ? "All Gigs" : category}
              </button>
            );
          })}
        </div>

        {/* Marketplace-Style Gig Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleGigs.map((gig, idx) => (
            <motion.article
              key={gig.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card group flex flex-col justify-between overflow-hidden rounded-2xl hover:-translate-y-1"
            >
              <div>
                {/* Gig Visual Cover Banner */}
                <div
                  className={`relative flex h-36 items-center justify-between overflow-hidden border-b border-white/[0.06] bg-gradient-to-br ${gig.accentGradient} px-6`}
                >
                  <div className="relative z-10 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 font-mono text-[10.5px] font-medium tracking-wider text-white/90 uppercase backdrop-blur-sm">
                        {gig.category}
                      </span>
                      {gig.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-portfolio-primary/50 bg-portfolio-primary/25 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#ffd7ce] backdrop-blur-sm">
                          <Sparkles className="h-3 w-3" />
                          {gig.badge}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/75">
                      <Clock className="h-3 w-3 text-portfolio-lavender" />
                      Delivery: {gig.deliveryLabel}
                    </span>
                  </div>

                  <GigCoverIcon iconKey={gig.iconKey} />
                </div>

                {/* Seller Mini Row & Gig Headline */}
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={PROFILE_DATA.portraitWebp}
                      alt={PROFILE_DATA.name}
                      width={32}
                      height={32}
                      className="h-7 w-7 rounded-full border border-white/15 object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-portfolio-text">
                        {PROFILE_DATA.name}
                      </p>
                      <p className="truncate font-mono text-[10px] text-portfolio-muted">
                        {gig.sellerTag}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-3.5 font-heading text-lg font-bold leading-snug text-portfolio-text transition-colors group-hover:text-white">
                    {gig.title}
                  </h3>

                  {/* Compact Package Preview Strip */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {gig.packages.map((pkg) => (
                      <div
                        key={pkg.name}
                        className="rounded-xl border border-white/[0.06] bg-portfolio-bg/65 px-2.5 py-2 text-center"
                      >
                        <p className="font-mono text-[10px] tracking-wider text-portfolio-muted uppercase">
                          {pkg.name}
                        </p>
                        <p className="mt-0.5 font-heading text-xs font-bold text-portfolio-text">
                          {pkg.price}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {gig.packages[1].features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-xs text-portfolio-muted"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-portfolio-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] bg-[#131516]/65 px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-portfolio-muted uppercase">
                    Starting at
                  </p>
                  <p className="font-heading text-xl font-extrabold text-portfolio-text">
                    {gig.startingPrice}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openGigOrder(gig)}
                  className="inline-flex items-center gap-2 rounded-full bg-portfolio-primary px-5 py-2.5 text-xs font-semibold text-white shadow-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e04b42] sm:text-sm"
                >
                  <span>Select Package</span>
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
                      <span>Open / Download Free</span>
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
            Note: Direct gig orders and paid resource requests open a pre-filled confirmation email to{" "}
            <span className="font-mono text-portfolio-text">{PROFILE_DATA.email}</span> so payment
            (bKash / Nagad / Bank / Card) is confirmed safely with zero hidden fees.
          </p>
        </div>
      </div>

      {/* Gig Package & Order Request Modal */}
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
              className="surface-card relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 sm:p-7"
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
              <h3 className="mt-2.5 pr-8 font-heading text-lg font-bold leading-snug text-portfolio-text sm:text-xl">
                {orderTarget.title}
              </h3>

              {/* Basic / Standard / Premium Tier Tabs (Fiverr style) */}
              {orderTarget.packages && (
                <div className="mt-4">
                  <div className="grid grid-cols-3 gap-2">
                    {orderTarget.packages.map((pkg, idx) => {
                      const active = selectedPkgIndex === idx;
                      return (
                        <button
                          key={pkg.name}
                          type="button"
                          onClick={() => setSelectedPkgIndex(idx)}
                          className={`rounded-xl border px-3 py-2 text-center transition ${
                            active
                              ? "border-portfolio-primary bg-portfolio-primary/15 text-white"
                              : "border-portfolio-border bg-portfolio-bg/70 text-portfolio-muted hover:border-portfolio-primary/45 hover:text-white"
                          }`}
                        >
                          <p className="font-mono text-[10px] uppercase">{pkg.name}</p>
                          <p className="font-heading text-xs font-bold">{pkg.price}</p>
                        </button>
                      );
                    })}
                  </div>
                  {activePackage && (
                    <div className="mt-3 rounded-xl border border-white/[0.06] bg-portfolio-bg/65 p-3">
                      <p className="text-xs font-medium text-portfolio-text">
                        {activePackage.summary}
                      </p>
                      <p className="mt-1 font-mono text-[10.5px] text-portfolio-muted">
                        Delivery: {activePackage.delivery}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {submitted ? (
                <div className="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200">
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
                    <span>Continue Order ({effectivePrice})</span>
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
