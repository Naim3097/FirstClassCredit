"use client";

import { useState, type FormEvent } from "react";
import { submitEnquiry } from "@/app/(frontend)/contact/actions";
import type { Locale } from "@/lib/locale";

const LABELS = {
  en: {
    thankYouTitle: "Thank you!",
    thankYouBody:
      "We've received your message and will get back to you within 1 working day.",
    name: "Name",
    namePlaceholder: "Your full name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    phone: "Phone Number",
    phonePlaceholder: "e.g. 016-855 8553",
    phoneHint: "Please enter a valid phone number (digits only).",
    enquiry: "Enquiry Type",
    enquiryPlaceholder: "Choose enquiry type...",
    enquiryMotorcycle: "Apply for Motorcycle HP Financing",
    enquirySmartphone: "Apply for Smartphone HP Financing",
    enquiryGeneral: "General Enquiry",
    message: "Message / Special Requests",
    messagePlaceholder: "Anything else we should know?",
    submit: "Send Message",
    submitting: "Sending...",
    errorGeneric:
      "Sorry, we couldn't send your message. Please try again, or call us directly.",
    errorFields: "Please fill in every field before sending.",
    errorRateLimit:
      "You've sent several messages just now. Please wait a minute before trying again.",
  },
  ms: {
    thankYouTitle: "Terima kasih!",
    thankYouBody:
      "Kami telah menerima mesej anda dan akan menghubungi anda semula dalam masa 1 hari bekerja.",
    name: "Nama",
    namePlaceholder: "Nama penuh anda",
    email: "E-mel",
    emailPlaceholder: "anda@email.com",
    phone: "Nombor Telefon",
    phonePlaceholder: "cth. 016-855 8553",
    phoneHint: "Sila masukkan nombor telefon yang sah (nombor sahaja).",
    enquiry: "Jenis Pertanyaan",
    enquiryPlaceholder: "Pilih jenis pertanyaan...",
    enquiryMotorcycle: "Mohon Pembiayaan Sewa Beli Motosikal",
    enquirySmartphone: "Mohon Pembiayaan Sewa Beli Telefon Pintar",
    enquiryGeneral: "Pertanyaan Umum",
    message: "Mesej / Permintaan Khas",
    messagePlaceholder: "Ada apa-apa lagi yang perlu kami tahu?",
    submit: "Hantar Mesej",
    submitting: "Menghantar...",
    errorGeneric:
      "Maaf, mesej anda tidak dapat dihantar. Sila cuba lagi, atau hubungi kami terus.",
    errorFields: "Sila lengkapkan semua ruangan sebelum menghantar.",
    errorRateLimit:
      "Anda telah menghantar beberapa mesej sebentar tadi. Sila tunggu seminit sebelum mencuba lagi.",
  },
} as const;

export default function ContactForm({ locale = "en" }: { locale?: Locale }) {
  const t = LABELS[locale];
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    enquiry: "",
    message: "",
  });
  // Honeypot: hidden from people, so anything here means a bot filled it in.
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Phone is digits only — letters and other characters are dropped as they are
  // typed. Spaces, dashes and a leading + stay allowed so "016-855 8553" and
  // "+60 16 855 8553" can still be entered the way people write them.
  const handlePhoneChange = (value: string) => {
    setFormData({ ...formData, phone: value.replace(/[^\d+\-\s]/g, "") });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (pending) return;
    // Guard against whitespace-only entries, which satisfy `required` natively.
    const trimmed = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      enquiry: formData.enquiry,
      message: formData.message.trim(),
    };
    setFormData(trimmed);
    if (Object.values(trimmed).some((value) => value === "")) {
      setError(t.errorFields);
      return;
    }

    setPending(true);
    setError(null);
    try {
      const result = await submitEnquiry({ ...trimmed, locale, website });
      if (result.ok) {
        setSubmitted(true);
      } else if (result.error === "rate-limit") {
        setError(t.errorRateLimit);
      } else {
        // The field-level messages are already handled by the inputs; anything
        // reaching here means the server rejected it, so keep the copy generic.
        setError(result.error === "missing" ? t.errorFields : t.errorGeneric);
      }
    } catch {
      setError(t.errorGeneric);
    } finally {
      setPending(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-16">
        <p className="text-[22px] font-semibold text-[#272A33] mb-2">
          {t.thankYouTitle}
        </p>
        <p className="text-[15px] text-[var(--text-secondary)]">
          {t.thankYouBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/*
        Honeypot. Positioned off-screen rather than `display:none`, since some
        bots skip hidden inputs but will happily fill a visible-to-the-DOM one.
        Hidden from assistive tech and taken out of the tab order so nobody
        using a keyboard or screen reader can land on it by accident.
      */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Row 1: Name | Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-[13px] font-semibold text-[#272A33] mb-1.5">
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 text-[15px] bg-white border border-[#e0e0e0] rounded-lg outline-none focus:border-[#2C76BB] transition-colors"
            placeholder={t.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-[13px] font-semibold text-[#272A33] mb-1.5">
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 text-[15px] bg-white border border-[#e0e0e0] rounded-lg outline-none focus:border-[#2C76BB] transition-colors"
            placeholder={t.emailPlaceholder}
          />
        </div>
      </div>

      {/* Row 2: Phone | Enquiry Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-[13px] font-semibold text-[#272A33] mb-1.5">
            {t.phone}
          </label>
          <input
            id="phone"
            type="tel"
            required
            inputMode="numeric"
            minLength={7}
            pattern="[\d+\-\s]*\d[\d+\-\s]*"
            title={t.phoneHint}
            value={formData.phone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            className="w-full px-4 py-3 text-[15px] bg-white border border-[#e0e0e0] rounded-lg outline-none focus:border-[#2C76BB] transition-colors"
            placeholder={t.phonePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="enquiry" className="block text-[13px] font-semibold text-[#272A33] mb-1.5">
            {t.enquiry}
          </label>
          <select
            id="enquiry"
            required
            value={formData.enquiry}
            onChange={(e) => setFormData({ ...formData, enquiry: e.target.value })}
            className="w-full px-4 py-3 text-[15px] bg-white border border-[#e0e0e0] rounded-lg outline-none focus:border-[#2C76BB] transition-colors text-[var(--text-secondary)] appearance-none"
          >
            <option value="">{t.enquiryPlaceholder}</option>
            <option value="motorcycle">{t.enquiryMotorcycle}</option>
            <option value="smartphone">{t.enquirySmartphone}</option>
            <option value="general">{t.enquiryGeneral}</option>
          </select>
        </div>
      </div>

      {/* Message — full width */}
      <div>
        <label htmlFor="message" className="block text-[13px] font-semibold text-[#272A33] mb-1.5">
          {t.message}
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 text-[15px] bg-white border border-[#e0e0e0] rounded-lg outline-none focus:border-[#2C76BB] transition-colors resize-none"
          placeholder={t.messagePlaceholder}
        />
      </div>

      {error && (
        <p role="alert" className="text-[14px] text-[#EE4720]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#EE4720] text-white text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? t.submitting : t.submit}
      </button>
    </form>
  );
}
