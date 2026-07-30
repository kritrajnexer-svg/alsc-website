"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="glass-card p-10 text-center">
        <div className="w-16 h-16 mx-auto mb-5 bg-brand-teal/10 rounded-2xl flex items-center justify-center">
          <svg className="w-8 h-8 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-display font-semibold text-xl text-navy-900 mb-2">Thank You</h3>
        <p className="text-navy-500 text-body-sm">
          This is a demo form. In production, your message will be sent to the ALSC team.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="firstName" className="block text-label-sm text-navy-600 mb-1.5">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-800 text-body-sm focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 outline-none transition-all duration-200"
            placeholder="John"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-label-sm text-navy-600 mb-1.5">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-800 text-body-sm focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 outline-none transition-all duration-200"
            placeholder="Doe"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="block text-label-sm text-navy-600 mb-1.5">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-800 text-body-sm focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 outline-none transition-all duration-200"
          placeholder="john@example.com"
        />
      </div>
      <div>
        <label htmlFor="company" className="block text-label-sm text-navy-600 mb-1.5">
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-800 text-body-sm focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 outline-none transition-all duration-200"
          placeholder="Company Name"
        />
      </div>
      <div>
        <label htmlFor="interest" className="block text-label-sm text-navy-600 mb-1.5">
          Interested In
        </label>
        <select
          id="interest"
          name="interest"
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-800 text-body-sm focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 outline-none transition-all duration-200"
        >
          <option value="">Select a product or service</option>
          <option value="product-info">Product Information</option>
          <option value="custom-synthesis">Custom Synthesis</option>
          <option value="contract-mfg">Contract Manufacturing</option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-label-sm text-navy-600 mb-1.5">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-800 text-body-sm focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 outline-none transition-all duration-200 resize-none"
          placeholder="Tell us about your requirements..."
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-teal text-white font-semibold rounded-full hover:bg-teal-600 transition-all duration-300 shadow-md"
      >
        Send Message
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
        </svg>
      </button>
      <p className="text-body-xs text-navy-400 text-center">
        <span className="placeholder-badge">Demo</span> This is a demo form for demonstration purposes.
      </p>
    </form>
  );
}
