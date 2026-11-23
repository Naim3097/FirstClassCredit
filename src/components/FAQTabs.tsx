"use client";

import { useRef, useState } from "react";
import FAQAccordion, { type FAQItem } from "./FAQAccordion";
import type { Locale } from "@/lib/locale";

interface FAQTabsProps {
  motorcycleItems: FAQItem[];
  smartphoneItems?: FAQItem[];
  smartphoneMessage?: string;
  /** Classes applied to the panel that wraps the accordion. */
  panelClassName?: string;
  locale?: Locale;
  /**
   * Keep the tab bar pinned under the navbar on phones while scrolling a long
   * list (Resources), so readers can switch category without scrolling back up.
   */
  stickyTabs?: boolean;
}

const TAB_LABELS = {
  en: {
    motorcycle: "Motorcycle HP Financing",
    smartphone: "Smartphone HP Financing",
    comingSoon: "Coming Soon",
  },
  ms: {
    motorcycle: "Pembiayaan Sewa Beli Motosikal",
    smartphone: "Pembiayaan Sewa Beli Telefon Pintar",
    comingSoon: "Akan Datang",
  },
} as const;

type TabKey = "motorcycle" | "smartphone";

export default function FAQTabs({
  motorcycleItems,
  smartphoneItems,
  smartphoneMessage,
  panelClassName = "",
  locale = "en",
  stickyTabs = false,
}: FAQTabsProps) {
  const [tab, setTab] = useState<TabKey>("motorcycle");
  const rootRef = useRef<HTMLDivElement>(null);

  const select = (key: TabKey) => {
    setTab(key);
    // With a pinned tab bar, switching while scrolled down jumps back to the
    // start of the new list instead of leaving the reader mid-way.
    const el = rootRef.current;
    if (stickyTabs && el) {
      const top = el.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 88, behavior: "smooth" });
    }
  };
  const L = TAB_LABELS[locale];
  const tabs: { key: TabKey; label: string }[] = [
    { key: "motorcycle", label: L.motorcycle },
    { key: "smartphone", label: L.smartphone },
  ];

  const items = tab === "motorcycle" ? motorcycleItems : smartphoneItems;

  return (
    <div ref={rootRef}>
      {/* Tab switcher — a two-up segmented control on phones, pills from sm */}
      <div
        className={`mb-6 ${
          stickyTabs
            ? "sticky top-[73px] z-20 -mx-5 px-5 py-2 bg-white/95 backdrop-blur sm:static sm:mx-0 sm:px-0 sm:py-0 sm:bg-transparent sm:backdrop-blur-none"
            : ""
        }`}
      >
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white border border-[#e2e6ef] sm:flex sm:flex-wrap sm:gap-3 sm:p-0 sm:rounded-none sm:bg-transparent sm:border-0">
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => select(t.key)}
              aria-pressed={active}
              className={`px-3 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-[12.5px] sm:text-[14px] leading-snug font-semibold transition-all duration-300 ${
                active
                  ? "bg-[#2C76BB] text-white shadow-[0_8px_20px_-8px_rgba(44,118,187,0.65)]"
                  : "text-[#272A33]/65 hover:text-[#2C76BB] sm:bg-white sm:border sm:border-[#e2e6ef] sm:hover:border-[#2C76BB]/40"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      </div>

      {items ? (
        <div key={tab} className={`impact-swap ${panelClassName}`}>
          <FAQAccordion items={items} />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#eef0f5] p-7 md:p-9 flex items-start gap-4 shadow-[0_10px_40px_-22px_rgba(13,36,97,0.25)]">
          <div className="w-11 h-11 rounded-full bg-[#E8F1FB] flex items-center justify-center flex-shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
              <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
            </svg>
          </div>
          <div>
            <h3 className="text-[16px] md:text-[17px] font-semibold text-[#272A33] mb-2">
              {L.comingSoon}
            </h3>
            <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed max-w-[560px]">
              {smartphoneMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
