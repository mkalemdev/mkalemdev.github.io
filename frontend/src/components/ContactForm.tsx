"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { buildMailtoFallback, sendInquiryToFastAPI } from "@/lib/api";
import type { ContactSubmitResult, ProjectCategoryType } from "@/lib/types";

const PROJECT_TYPES: ProjectCategoryType[] = [
  "Backend & API Development",
  "Python Automation",
  "Web Scraping & Data Systems",
  "Full-Time / Remote Role",
  "Agency Partnership",
];

export function ContactForm({ recipientEmail }: { recipientEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<ProjectCategoryType>(
    "Backend & API Development"
  );
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactSubmitResult | null>(null);

  const directMailtoUrl = buildMailtoFallback(
    {
      name: name.trim() || "Prospective Client",
      email: email.trim() || "",
      project_type: projectType,
      budget_range: budgetRange.trim() || undefined,
      message: message.trim() || "Hi Kaleem, I would like to discuss a project or role.",
    },
    recipientEmail
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    setResult(null);

    if (name.trim().length < 2) {
      setValidationError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!email.trim().includes("@")) {
      setValidationError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setValidationError("Please describe your project or opportunity (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const response = await sendInquiryToFastAPI(
        {
          name,
          email,
          project_type: projectType,
          budget_range: budgetRange,
          message,
          website,
        },
        recipientEmail
      );
      setResult(response);
      if (response.ok && response.deliveryMode === "smtp_sent") {
        setName("");
        setEmail("");
        setBudgetRange("");
        setMessage("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
            Name <span className="text-[#E5A93C]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#E5A93C] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
            Email <span className="text-[#E5A93C]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#E5A93C] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-type" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
            Engagement Type
          </label>
          <select
            id="contact-type"
            name="project_type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value as ProjectCategoryType)}
            className="w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] focus:border-[#E5A93C] focus:outline-none transition-colors"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-budget" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
            Budget / Compensation <span className="text-[#52525B]">(Optional)</span>
          </label>
          <input
            id="contact-budget"
            name="budget_range"
            type="text"
            maxLength={120}
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            placeholder="e.g. $500–$1,500 or Full-time"
            className="w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#E5A93C] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Honeypot field for bot filtering on FastAPI /api/v1/contact */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
          Project Details or Opportunity <span className="text-[#E5A93C]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the workflow, dispatching/API requirements, data sources, or role..."
          className="w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#E5A93C] focus:outline-none transition-colors"
        />
      </div>

      {validationError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {result && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm space-y-2 ${
            result.ok && result.deliveryMode === "smtp_sent"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              : "border-[#E5A93C]/30 bg-[#E5A93C]/10 text-[#F4F4F5]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {result.ok ? (
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#E5A93C]" />
            ) : (
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-300" />
            )}
            <span>{result.message}</span>
          </div>
          {(!result.ok || result.deliveryMode === "mailto_fallback_required") && (
            <div className="pl-6">
              <a
                href={result.mailtoUrl}
                className="inline-flex items-center gap-1.5 font-mono text-xs underline text-[#E5A93C] hover:text-[#F3CF7A]"
              >
                <Mail className="w-3.5 h-3.5" />
                Open pre-filled email in your mail client
              </a>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4F4F5] text-[#09090B] font-semibold text-sm hover:bg-[#E5A93C] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="w-4 h-4" />
          {submitting ? "Sending Inquiry..." : "Send Inquiry"}
        </button>

        <a
          href={directMailtoUrl}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#A1A1AA] hover:text-[#E5A93C] transition-colors"
        >
          <Mail className="w-3.5 h-3.5" />
          Or email {recipientEmail} directly
        </a>
      </div>
    </form>
  );
}
