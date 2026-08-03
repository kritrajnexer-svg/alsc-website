"use client";

import { useState } from "react";
import { PRODUCTS } from "@/data/products";

const inputClass =
  "w-full bg-surface-container-low border border-outline-variant rounded px-sm py-xs text-body-sm text-on-surface focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all duration-200";

const inputErrorClass =
  "w-full bg-surface-container-low border border-error rounded px-sm py-xs text-body-sm text-on-surface focus:ring-2 focus:ring-error focus:border-transparent outline-none transition-all duration-200";

const labelClass = "label-caps text-on-surface-variant mb-xs block";

type FormErrors = Partial<Record<"firstName" | "lastName" | "email" | "message", string>>;

const VALID_FIELDS: Array<keyof FormErrors> = ["firstName", "lastName", "email", "message"];

const VALID_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ productId }: { productId?: string }) {
  const product = productId ? PRODUCTS.find((p) => p.id === productId) : undefined;
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  function validateField(name: keyof FormErrors, value: string): string | undefined {
    if (name === "firstName" && !value.trim()) return "First name is required.";
    if (name === "lastName" && !value.trim()) return "Last name is required.";
    if (name === "email") {
      if (!value.trim()) return "Email is required.";
      if (!VALID_EMAIL.test(value.trim())) return "Enter a valid email address.";
    }
    if (name === "message" && !value.trim()) return "Please describe your inquiry.";
    return undefined;
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = e.target.name as keyof FormErrors;
    if (!VALID_FIELDS.includes(name)) return;
    setTouched((t) => ({ ...t, [name]: true }));
    const error = validateField(name, e.target.value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      firstName: String(data.get("firstName") ?? ""),
      lastName: String(data.get("lastName") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const nextErrors: FormErrors = {};
    (Object.keys(values) as Array<keyof FormErrors>).forEach((key) => {
      const error = validateField(key, values[key]);
      if (error) nextErrors[key] = error;
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0];
      const el = form.elements.namedItem(firstInvalid);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    setStatus("submitting");
    setTimeout(() => setStatus("success"), 900);
  }

  if (status === "success") {
    return (
      <div className="bg-white border border-outline-variant rounded-lg p-10 text-center" role="status">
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
    <form className="space-y-md" onSubmit={handleSubmit} noValidate>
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
            placeholder="John"
            className={errors.firstName && touched.firstName ? inputErrorClass : inputClass}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            onBlur={handleBlur}
          />
          {errors.firstName && touched.firstName && (
            <p id="firstName-error" role="alert" className="text-error text-body-xs mt-xs">
              {errors.firstName}
            </p>
          )}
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
            placeholder="Doe"
            className={errors.lastName && touched.lastName ? inputErrorClass : inputClass}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            onBlur={handleBlur}
          />
          {errors.lastName && touched.lastName && (
            <p id="lastName-error" role="alert" className="text-error text-body-xs mt-xs">
              {errors.lastName}
            </p>
          )}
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
          placeholder="john@example.com"
          className={errors.email && touched.email ? inputErrorClass : inputClass}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          onBlur={handleBlur}
        />
        {errors.email && touched.email && (
          <p id="email-error" role="alert" className="text-error text-body-xs mt-xs">
            {errors.email}
          </p>
        )}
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
        <select id="interest" name="interest" className={inputClass} defaultValue={product ? "product-info" : ""}>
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
        {product && (
          <p className="text-body-xs text-secondary flex items-center gap-xs bg-secondary-container/30 border border-secondary/20 px-sm py-xs">
            <span className="material-symbols-outlined text-sm">inventory_2</span>
            Inquiry targeted at {product.name} (BATCH: {product.code})
          </p>
        )}
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={
            product
              ? `Pricing and technical inquiry for ${product.name} (BATCH: ${product.code}).`
              : ""
          }
          className={`${errors.message && touched.message ? inputErrorClass : inputClass} resize-none`}
          placeholder="Describe your formulation requirements, batch volumes, or testing needs..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onBlur={handleBlur}
        />
        {errors.message && touched.message && (
          <p id="message-error" role="alert" className="text-error text-body-xs mt-xs">
            {errors.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-sm px-lg py-3 bg-safety-orange text-white label-caps rounded hover:brightness-95 transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <>
            <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
            Submitting Request…
          </>
        ) : (
          <>
            Submit Request for Analysis
            <span className="material-symbols-outlined text-base">send</span>
          </>
        )}
      </button>
    </form>
  );
}
