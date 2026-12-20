"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeDollarSign,
  Building2,
  ChevronDown,
  CreditCard,
  HelpCircle,
  LayoutGrid,
  MapPin,
  MessageCircleQuestion,
  PhoneCall,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { FAQS, FAQ_CATEGORIES, type Faq, type FaqCategory } from "@/data/faqs";

type Tab = "All" | FaqCategory;

const TAB_ICONS: Record<Tab, typeof LayoutGrid> = {
  All: LayoutGrid,
  Refinance: RefreshCw,
  "Credit & Income": CreditCard,
  "Jumbo & Specialty": Building2,
  "Process & Local": MapPin,
};

/* Highlights the search term inside question/answer text */
function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const parts = text.split(new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return (
    <>
      {parts.map((p, i) =>
        p.toLowerCase() === term.toLowerCase() ? (
          <mark key={i} className="rounded bg-[#C7DBFF] px-0.5 text-[#002779]">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function FaqItem({
  faq,
  index,
  open,
  onToggle,
  term,
  showCategory,
}: {
  faq: Faq;
  index: number;
  open: boolean;
  onToggle: () => void;
  term: string;
  showCategory: boolean;
}) {
  const id = `faq-${index}`;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.03 }}
      className={`overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${
        open
          ? "border-[#0042AE]/40 shadow-[0_15px_40px_-20px_rgba(0,66,174,0.45)]"
          : "border-slate-200 hover:border-[#0042AE]/25 hover:shadow-[0_10px_30px_-20px_rgba(0,66,174,0.35)]"
      }`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-start gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#006BEC] sm:px-6 sm:py-5"
        >
          <span
            className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-bold transition-colors duration-300 ${
              open
                ? "bg-gradient-to-br from-[#0042AE] to-[#006BEC] text-white"
                : "bg-[#EAF2FF] text-[#0042AE]"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1">
            {showCategory && (
              <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#006BEC]">
                {faq.category}
              </span>
            )}
            <span className="block font-semibold text-[#002779] sm:text-[17px]">
              <Highlight text={faq.question} term={term} />
            </span>
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors ${
              open ? "border-[#0042AE] bg-[#0042AE] text-white" : "border-slate-200 text-[#0042AE]"
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="ml-[4.25rem] mr-5 border-l-2 border-[#006BEC]/30 pb-5 pl-4 text-[15px] leading-relaxed text-slate-600 sm:mr-6 sm:ml-[4.75rem]">
              <Highlight text={faq.answer} term={term} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqCenter() {
  const [tab, setTab] = useState<Tab>("All");
  const [query, setQuery] = useState("");
  const [openQ, setOpenQ] = useState<string | null>(FAQS[0].question);

  const term = query.trim();
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: FAQS.length };
    FAQ_CATEGORIES.forEach((cat) => (c[cat] = FAQS.filter((f) => f.category === cat).length));
    return c;
  }, []);

  const list = useMemo(() => {
    const t = term.toLowerCase();
    return FAQS.filter(
      (f) =>
        (tab === "All" || f.category === tab) &&
        (!t || f.question.toLowerCase().includes(t) || f.answer.toLowerCase().includes(t)),
    );
  }, [tab, term]);

  // Google rich results (FAQPage structured data)
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    }),
    [],
  );

  const tabs: Tab[] = ["All", ...FAQ_CATEGORIES];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* background graphics */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(#0042AE12_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_60%)]" />
        <div className="absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-[#006BEC]/[0.07] blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#0042AE]/[0.07] blur-3xl" />
        {[
          { Icon: HelpCircle, x: "5%", y: "12%", d: 0 },
          { Icon: BadgeDollarSign, x: "91%", y: "16%", d: 0.6 },
        ].map(({ Icon, x, y, d }, i) => (
          <motion.div
            key={i}
            className="absolute hidden h-14 w-14 items-center justify-center rounded-2xl border border-[#0042AE]/15 bg-[#0042AE]/[0.06] shadow-lg backdrop-blur-md xl:flex"
            style={{ left: x, top: y }}
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: d, type: "spring" }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon className="h-6 w-6 text-[#0042AE]" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        {/* heading */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF2FF] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#0042AE]">
            <MessageCircleQuestion className="h-3.5 w-3.5" />
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="font-serif text-3xl font-extrabold tracking-tight text-[#002779] sm:text-4xl md:text-5xl"
            style={{ textShadow: "0 10px 30px rgba(0,66,174,0.15)" }}
          >
            Mortgage{" "}
            <span className="bg-gradient-to-r from-[#0042AE] to-[#006BEC] bg-clip-text text-transparent">
              FAQ Center
            </span>
          </h2>
          <motion.div
            className="mx-auto mt-4 h-1 rounded-full bg-gradient-to-r from-[#002779] via-[#0042AE] to-[#006BEC]"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <p className="mx-auto mt-5 max-w-xl text-slate-600">
            {FAQS.length}+ expert answers to the mortgage questions California borrowers ask most.
          </p>
        </motion.header>

        {/* search */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mb-6 max-w-2xl"
        >
          <label className="group relative block">
            <span className="sr-only">Search questions</span>
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0042AE]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions… e.g. jumbo, DSCR"
              className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-14 pr-12 text-[15px] text-[#002779] shadow-[0_10px_30px_-20px_rgba(0,66,174,0.4)] outline-none transition placeholder:text-slate-400 focus:border-[#0042AE] focus:ring-4 focus:ring-[#006BEC]/15 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-[#0042AE] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </motion.div>

        {/* tabs */}
        <div className="-mx-5 mb-10 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div role="tablist" aria-label="FAQ categories" className="mx-auto flex w-max gap-2 rounded-2xl bg-[#F5F9FF] p-1.5 ring-1 ring-[#0042AE]/10">
            {tabs.map((t) => {
              const Icon = TAB_ICONS[t];
              const active = tab === t;
              return (
                <button
                  key={t}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t)}
                  className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#006BEC] ${
                    active ? "text-white" : "text-[#0042AE] hover:bg-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faq-tab"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#002779] via-[#0042AE] to-[#006BEC] shadow-lg shadow-[#0042AE]/30"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{t}</span>
                  <span
                    className={`relative rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-[#EAF2FF] text-[#0042AE]"
                    }`}
                  >
                    {counts[t]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* questions */}
          <div className="min-w-0">
            <p className="mb-4 text-sm text-slate-500" aria-live="polite">
              Showing <strong className="text-[#002779]">{list.length}</strong>{" "}
              {list.length === 1 ? "question" : "questions"}
              {term && (
                <>
                  {" "}for “<span className="text-[#0042AE]">{term}</span>”
                </>
              )}
            </p>

            <motion.div layout className="space-y-3">
              <AnimatePresence mode="popLayout">
                {list.map((f) => (
                  <FaqItem
                    key={f.question}
                    faq={f}
                    index={FAQS.indexOf(f)}
                    open={openQ === f.question}
                    onToggle={() => setOpenQ(openQ === f.question ? null : f.question)}
                    term={term}
                    showCategory={tab === "All"}
                  />
                ))}
              </AnimatePresence>

              {list.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl border border-dashed border-[#0042AE]/25 bg-[#F5F9FF] p-10 text-center"
                >
                  <HelpCircle className="mx-auto mb-3 h-10 w-10 text-[#006BEC]" />
                  <p className="font-semibold text-[#002779]">No matching questions</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Try another word, or ask Raven directly, she answers every question personally.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* side card */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#001A52] via-[#002779] to-[#0042AE] p-7 text-white shadow-2xl shadow-[#002779]/30"
            >
              <span aria-hidden className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/[.08]" />
              <span aria-hidden className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-white/[.05]" />
              <div className="relative">
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                  <MessageCircleQuestion className="h-6 w-6" />
                </span>
                <h3 className="font-serif text-2xl font-bold">Still have a question?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Every loan file is different. Get a straight answer for your situation, no
                  pressure, no obligation.
                </p>
                <a
                  href={brand.phoneHref}
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0042AE] shadow-lg transition hover:-translate-y-0.5"
                >
                  <PhoneCall className="h-4 w-4" /> Call {brand.phoneDisplay}
                </a>
                <a
                  href={`mailto:${brand.email}`}
                  className="mt-3 flex items-center justify-center rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Email Raven
                </a>
                <p className="mt-5 border-t border-white/15 pt-4 text-xs text-white/60">
                  {brand.name} · NMLS #{brand.nmls} · {brand.companyShort}
                </p>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}