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
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#2a191a] px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_26px_-6px_rgba(0,0,0,0.86)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:shadow-[0_16px_30px_-6px_rgba(214,62,56,0.75)] sm:self-auto"
          >
            <Mail className="h-3.5 w-3.5 text-portfolio-lavender" />
            <span>Custom Order</span>
          </button>
        </div>

        {/* Category Filter Pills (Fiverr/Upwork style) */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {GIG_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? "bg-portfolio-primary text-white shadow-[0_12px_26px_-6px_rgba(214,62,56,0.78)] hover:-translate-y-0.5"
                    : "bg-[#1c2023] text-portfolio-muted shadow-[0_10px_22px_-6px_rgba(0,0,0,0.82)] hover:-translate-y-0.5 hover:bg-[#262b2f] hover:text-white hover:shadow-[0_14px_28px_-6px_rgba(0,0,0,0.9),0_0_20px_-6px_rgba(214,62,56,0.45)]"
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
              className="surface-card group flex flex-col justify-between overflow-hidden rounded-2xl hover:-translate-y-1.5"
            >
              <div>
                {/* Gig Visual Cover Banner */}
                <div
                  className={`relative flex h-36 items-center justify-between overflow-hidden bg-gradient-to-br ${gig.accentGradient} px-6 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.85)]`}
                >
                  <div className="relative z-10 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[10.5px] font-medium tracking-wider text-white/95 uppercase shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)] backdrop-blur-sm">
                        {gig.category}
                      </span>
                      {gig.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-portfolio-primary/85 px-2.5 py-0.5 text-[10.5px] font-semibold text-white shadow-[0_8px_18px_-4px_rgba(214,62,56,0.7)] backdrop-blur-sm">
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
                      className="h-7 w-7 rounded-full object-cover object-top shadow-[0_6px_14px_-2px_rgba(0,0,0,0.85)]"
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
                        className="rounded-xl bg-[#141719] px-2.5 py-2 text-center shadow-[0_8px_18px_-6px_rgba(0,0,0,0.82)]"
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
              <div className="flex items-center justify-between gap-3 bg-[#131618]/90 px-6 py-4 shadow-[0_-12px_26px_-12px_rgba(0,0,0,0.85)]">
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
                  className="inline-flex items-center gap-2 rounded-full bg-portfolio-primary px-5 py-2.5 text-xs font-semibold text-white shadow-[0_12px_26px_-6px_rgba(214,62,56,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e24b43] hover:shadow-[0_16px_32px_-6px_rgba(214,62,56,0.9)] sm:text-sm"
                >
                  <span>Select Package</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Downloadable Resources & Digital Packs */}
        <div className="mt-16 pt-10">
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
                className="surface-card flex flex-col justify-between rounded-2xl p-5 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#141719] text-portfolio-lavender shadow-[0_8px_18px_-4px_rgba(0,0,0,0.82)]">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold shadow-sm ${
                        item.isFree
                          ? "bg-emerald-500/18 text-emerald-300"
                          : "bg-[#2a191a] text-portfolio-lavender"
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
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                    item.isFree
                      ? "bg-[#15181b] text-portfolio-text shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)] hover:bg-[#24292e] hover:text-white hover:shadow-[0_14px_28px_-6px_rgba(0,0,0,0.92),0_0_20px_-6px_rgba(214,62,56,0.45)]"
                      : "bg-[#2a191a] text-white shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)] hover:bg-portfolio-primary hover:shadow-[0_14px_28px_-6px_rgba(214,62,56,0.75)]"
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
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#15181b] text-portfolio-muted shadow-[0_8px_18px_-4px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2a191a] px-3 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-portfolio-lavender uppercase shadow-sm">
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
                          className={`rounded-xl px-3 py-2 text-center transition-all duration-200 ${
                            active
                              ? "bg-portfolio-primary text-white shadow-[0_10px_24px_-6px_rgba(214,62,56,0.75)]"
                              : "bg-[#14171a] text-portfolio-muted shadow-[0_8px_18px_-6px_rgba(0,0,0,0.82)] hover:bg-[#1e2327] hover:text-white"
                          }`}
                        >
                          <p className="font-mono text-[10px] uppercase">{pkg.name}</p>
                          <p className="font-heading text-xs font-bold">{pkg.price}</p>
                        </button>
                      );
                    })}
                  </div>
                  {activePackage && (
                    <div className="mt-3 rounded-xl bg-[#14171a] p-3 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.84)]">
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
                <div className="mt-5 rounded-xl bg-emerald-500/15 p-4 text-sm text-emerald-200 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)]">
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
                        className="mt-1.5 w-full rounded-xl bg-[#121518] px-3.5 py-2.5 text-sm text-portfolio-text shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] placeholder:text-portfolio-muted/60 focus:ring-2 focus:ring-portfolio-primary/65 focus:outline-none"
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
                        className="mt-1.5 w-full rounded-xl bg-[#121518] px-3.5 py-2.5 text-sm text-portfolio-text shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] placeholder:text-portfolio-muted/60 focus:ring-2 focus:ring-portfolio-primary/65 focus:outline-none"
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
                            className={`rounded-xl px-3 py-2 text-left text-xs font-medium transition-all duration-200 ${
                              active
                                ? "bg-portfolio-primary text-white shadow-[0_10px_22px_-6px_rgba(214,62,56,0.75)]"
                                : "bg-[#14171a] text-portfolio-muted shadow-[0_8px_18px_-6px_rgba(0,0,0,0.82)] hover:bg-[#1e2327] hover:text-white"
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
                      className="mt-1.5 w-full resize-y rounded-xl bg-[#121518] px-3.5 py-2.5 text-sm text-portfolio-text shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] placeholder:text-portfolio-muted/60 focus:ring-2 focus:ring-portfolio-primary/65 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-portfolio-primary px-6 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-6px_rgba(214,62,56,0.78)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e24b43]"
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
