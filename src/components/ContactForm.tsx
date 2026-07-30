"use client";

export default function ContactForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Thank you for your message. This is a demo form — in production, this will connect to your email system.");
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-navy-700 mb-1">
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-colors"
            placeholder="John"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-navy-700 mb-1">
            Last Name *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-colors"
            placeholder="Doe"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-1">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-colors"
          placeholder="john@example.com"
        />
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-navy-700 mb-1">
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-colors"
          placeholder="Company Name"
        />
      </div>
      <div>
        <label htmlFor="interest" className="block text-sm font-medium text-navy-700 mb-1">
          Interested In
        </label>
        <select
          id="interest"
          name="interest"
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-colors"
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
        <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-1">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-colors resize-none"
          placeholder="Tell us about your requirements..."
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center px-8 py-4 bg-brand-blue text-white font-semibold rounded-full hover:bg-navy-800 transition-all duration-300 shadow-md"
      >
        Send Message
      </button>
    </form>
  );
}