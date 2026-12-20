"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, Loader2, MapPin, PhoneCall, ShieldCheck, X } from "lucide-react";
import { brand } from "@/lib/brand";

/** Raven's LeadConnector (GoHighLevel) booking calendar – same one used on ravenarmenta.com */
export const BOOKING_URL =
  "https://api.leadconnectorhq.com/widget/booking/uz7vDD2WhToTSply2Ae0";

/** Raven's office time zone – Burlingame, California */
export const RAVEN_TIMEZONE = "America/Los_Angeles";

type Ctx = { open: () => void; close: () => void };
const ScheduleContext = createContext<Ctx | null>(null);

/** Call `useSchedule().open()` from any button to open the popup. */
export function useSchedule() {
  const ctx = useContext(ScheduleContext);
  if (!ctx) throw new Error("useSchedule must be used inside <ScheduleProvider>");
  return ctx;
}

/** Live clock showing the current time in Burlingame, CA */
function BurlingameClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return null;

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: RAVEN_TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone: RAVEN_TIMEZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(now);
  const tzName =
    new Intl.DateTimeFormat("en-US", { timeZone: RAVEN_TIMEZONE, timeZoneName: "short" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "PT";

  return (
    <span className="inline-flex items-center gap-1.5">
      <Clock className="h-3.5 w-3.5" />
      {day} · {time} {tzName} in Burlingame
    </span>
  );
}

function ScheduleModal({ onClose }: { onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Esc to close, lock page scroll, focus the close button
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* backdrop */}
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#001A52]/60 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="schedule-title"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className="relative flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-[0_40px_100px_-20px_rgba(0,26,82,0.6)] sm:rounded-[1.75rem]"
      >
        {/* header */}
        <div className="relative shrink-0 overflow-hidden bg-gradient-to-r from-[#002779] via-[#0042AE] to-[#006BEC] px-6 pb-5 pt-6 text-white sm:px-8">
          <span aria-hidden className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/10" />
          <span aria-hidden className="absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-white/[.06]" />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close scheduling window"
            className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 transition hover:rotate-90 hover:bg-white hover:text-[#0042AE]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative pr-12">
            <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] ring-1 ring-white/20">
              <CalendarDays className="h-3.5 w-3.5" /> Free · 30 min
            </span>
            <h2 id="schedule-title" className="font-serif text-2xl font-bold sm:text-3xl">
              Schedule a Free Consultation
            </h2>
            <p className="mt-1 hidden text-sm text-white/80 sm:block">
              Pick a time that works for you. Raven will review your scenario and present your
              options clearly.
            </p>
          </div>
        </div>

        {/* time-zone strip */}
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1.5 border-b border-[#0042AE]/10 bg-[#EAF2FF] px-6 py-2.5 text-xs font-medium text-[#0042AE] sm:px-8">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Times in Pacific Time (Burlingame, CA)
          </span>
          <BurlingameClock />
        </div>

        {/* calendar */}
        <div className="relative min-h-[300px] flex-1 overflow-y-auto bg-white">
          {!loaded && (
            <div className="absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-3 text-[#0042AE]">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p className="text-sm font-medium">Loading Raven&apos;s calendar…</p>
              </div>
            </div>
          )}
          <iframe
            src={BOOKING_URL}
            title="Book a free consultation with Raven Armenta"
            onLoad={() => setLoaded(true)}
            className={`block h-[640px] w-full border-0 transition-opacity duration-500 sm:h-[700px] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            scrolling="yes"
          />
        </div>

        {/* footer */}
        <div className="flex shrink-0 flex-col gap-2 border-t border-slate-100 px-6 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#006BEC]" />
            No obligation · {brand.name} · NMLS #{brand.nmls}
          </span>
          <a
            href={brand.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0042AE] hover:underline"
          >
            <PhoneCall className="h-3.5 w-3.5" /> Prefer to call? {brand.phoneDisplay}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Wrap the app once (in app/layout.tsx). Renders the popup when opened. */
export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Allow links like <a href="#schedule"> anywhere on the site to open the popup
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#schedule") {
        setIsOpen(true);
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return (
    <ScheduleContext.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>{isOpen && <ScheduleModal onClose={close} />}</AnimatePresence>
    </ScheduleContext.Provider>
  );
}

/** Ready-made button that opens the popup. Pass your own className to restyle it. */
export function ScheduleButton({
  children = "Schedule Consultation",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const { open } = useSchedule();
  return (
    <button
      type="button"
      onClick={open}
      className={
        className ??
        "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#002779] via-[#0042AE] to-[#006BEC] px-6 py-3 font-bold text-white shadow-lg shadow-[#0042AE]/30 transition hover:-translate-y-0.5"
      }
    >
      {children}
    </button>
  );
}