"use client";

import { useState } from "react";

const inputClass =
  "w-full bg-surface-container-low border border-outline-variant rounded px-sm py-xs text-body-sm text-on-surface focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all duration-200";

const labelClass = "label-caps text-on-surface-variant mb-xs block";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white border border-outline-variant rounded-lg p-10 text-center">
        <div className="w-14 h-14 mx-auto mb-md bg-secondary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-secondary text-2xl">check_circle</span>
        </div>
        <h3 className="font-display font-semibold text-xl text-primary mb-2">
          Request Received
        </h3>
        <p className="text-on-surface-variant text-body-sm">
          <span className="placeholder-badge mb-2">Demo</span>
          <br />
          In production, your inquiry will be routed to the ALSC technical team.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-md" onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-md">
        <div className="space-y-xs">
          <label htmlFor="firstName" className={labelClass}>
            First Name <span className="text-error">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            className={inputClass}
            placeholder="John"
          />
        </div>
        <div className="space-y-xs">
          <label htmlFor="lastName" className={labelClass}>
            Last Name <span className="text-error">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            className={inputClass}
            placeholder="Doe"
          />
        </div>
      </div>
      <div className="space-y-xs">
        <label htmlFor="email" className={labelClass}>
          Email <span className="text-error">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className={inputClass}
          placeholder="john@example.com"
        />
      </div>
      <div className="space-y-xs">
        <label htmlFor="company" className={labelClass}>
          Company Entity
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className={inputClass}
          placeholder="Global Chemicals Ltd."
        />
      </div>
      <div className="space-y-xs">
        <label htmlFor="interest" className={labelClass}>
          Service Interest
        </label>
        <select
          id="interest"
          name="interest"
          className={inputClass}
        >
          <option value="">Select a product or service</option>
          <option value="product-info">Product Information</option>
          <option value="custom-synthesis">Custom Synthesis</option>
          <option value="contract-mfg">Contract Manufacturing</option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="space-y-xs">
        <label htmlFor="message" className={labelClass}>
          Project Specifications / Inquiry <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={`${inputClass} resize-none`}
          placeholder="Describe your formulation requirements, batch volumes, or testing needs..."
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-sm px-lg py-3 bg-safety-orange text-white label-caps rounded hover:brightness-110 transition-all active:scale-[0.99] shadow-lg"
      >
        Submit Request for Analysis
        <span className="material-symbols-outlined text-sm">send</span>
      </button>
    </form>
  );
}
