export const MANUFACTURING_STEPS = [
  { step: "01", title: "Raw Material Inspection", description: "Incoming materials verified against specifications with full batch traceability.", duration: "Incoming QC" },
  { step: "02", title: "Batch Formulation", description: "Precision weighing and mixing per validated formulation protocols.", duration: "Preparation" },
  { step: "03", title: "Chemical Synthesis", description: "Controlled reaction in monitored reactors with real-time parameter tracking.", duration: "Processing" },
  { step: "04", title: "Purification", description: "Distillation, crystallization, or filtration to achieve target purity.", duration: "Refining" },
  { step: "05", title: "Quality Testing", description: "Comprehensive analytical testing against specification limits.", duration: "QC Hold" },
  { step: "06", title: "Packaging & Dispatch", description: "Certified product packaged, labeled, and dispatched with COA.", duration: "Dispatch" },
] as const;

export const CAPABILITIES = [
  { icon: "batch", title: "Batch Processing", description: "Flexible batch reactors from lab scale to commercial production volumes. [Demo capacity data for illustration.]" },
  { icon: "custom", title: "Custom Synthesis", description: "Tailored synthesis programs from concept to commercial scale. [Demo service offering.]" },
  { icon: "scale", title: "Scale-Up", description: "Process development and scale-up from grams to metric tons. [Demo capability.]" },
  { icon: "contract", title: "Contract Manufacturing", description: "End-to-end manufacturing partnership for specialty chemicals. [Demo service offering.]" },
  { icon: "rd", title: "R&D Support", description: "Dedicated research team for process optimization and new product development." },
  { icon: "regulatory", title: "Regulatory Compliance", description: "Products manufactured in compliance with applicable regulatory standards." },
] as const;

export const SUSTAINABILITY_GOALS = [
  { number: "01", title: "Waste Reduction", description: "Implement advanced waste minimization and recycling programs across all production units. [Demo goal.]" },
  { number: "02", title: "Energy Optimization", description: "Reduce energy consumption through efficient processes and renewable energy adoption. [Demo goal.]" },
  { number: "03", title: "Water Stewardship", description: "Zero liquid discharge implementation and water recycling initiatives. [Demo goal.]" },
  { number: "04", title: "Green Chemistry", description: "Develop eco-friendly product alternatives and solvent-free processes. [Demo goal.]" },
  { number: "05", title: "Emission Control", description: "Advanced emission control systems to minimize environmental impact. [Demo goal.]" },
  { number: "06", title: "Community Engagement", description: "Environmental education and community partnership programs. [Demo goal.]" },
] as const;

export const QUALITY_STEPS = [
  { title: "Raw Material Testing", description: "Every incoming batch is tested against predefined specifications before release to production." },
  { title: "In-Process Monitoring", description: "Real-time monitoring of critical process parameters throughout manufacturing." },
  { title: "Finished Product Analysis", description: "Comprehensive analytical testing including purity, potency, and stability." },
  { title: "Batch Documentation", description: "Full batch records maintained with complete traceability and audit trail." },
  { title: "Stability Studies", description: "Ongoing stability monitoring to ensure product integrity throughout shelf life." },
] as const;
