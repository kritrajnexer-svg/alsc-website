export const MANUFACTURING_STEPS = [
  { step: "01", title: "Raw Material Qualification", description: "Incoming materials undergo comprehensive identity testing, purity analysis, and supplier documentation review before warehouse release.", duration: "Incoming QC (24–48 hrs)" },
  { step: "02", title: "Batch Formulation & Dispensing", description: "Precision weighing and dispensing per validated master batch records, with complete material traceability and segregation.", duration: "Preparation (2–4 hrs)" },
  { step: "03", title: "Chemical Synthesis & Processing", description: "Reaction monitoring in jacketed SS/GL reactors with real-time temperature, pressure, and pH control per SOP.", duration: "Processing (4–48 hrs)" },
  { step: "04", title: "Purification & Isolation", description: "Product purification via fractional distillation, crystallization, solvent extraction, or membrane filtration to achieve target specifications.", duration: "Refining (2–12 hrs)" },
  { step: "05", title: "Quality Control Release", description: "Finished product analyzed by GC, HPLC, FTIR, and wet chemistry methods. Certificate of Analysis issued upon conformance.", duration: "QC Hold (24–72 hrs)" },
  { step: "06", title: "Packaging, Labeling & Dispatch", description: "Product filled, sealed, labeled with GHS-compliant markings, and dispatched with full batch documentation and COA.", duration: "Dispatch (4–8 hrs)" },
] as const;

export const CAPABILITIES = [
  { icon: "batch", title: "Batch Processing", description: "Multi-product batch reactors from 500 L to 10,000 L capacity, with temperature range −10°C to 200°C and pressure up to 10 bar." },
  { icon: "custom", title: "Custom Synthesis", description: "End-to-end custom synthesis programs from lab-scale feasibility (grams) through pilot plant optimization to commercial production (metric tons)." },
  { icon: "scale", title: "Process Scale-Up", description: "Dedicated scale-up suite bridging laboratory development and full-scale manufacturing with analytical support at every stage." },
  { icon: "contract", title: "Contract Manufacturing", description: "Comprehensive toll and contract manufacturing partnerships for specialty chemicals, from raw material procurement to finished product logistics." },
  { icon: "rd", title: "R&D & Process Development", description: "In-house R&D team specializing in route selection, process optimization, impurity profiling, and cost reduction without compromising quality." },
  { icon: "regulatory", title: "Regulatory Compliance", description: "Products manufactured in accordance with applicable regulatory frameworks. Full batch traceability, stability data, and technical documentation available." },
] as const;

export const SUSTAINABILITY_GOALS = [
  { number: "01", title: "Waste Minimization", description: "Implement solvent recovery systems targeting 80%+ recycling rate across all production streams, reducing hazardous waste generation and disposal costs." },
  { number: "02", title: "Energy Efficiency", description: "Optimize heating and cooling systems across reactors and distillation columns. Target 15% reduction in energy intensity per batch by process integration." },
  { number: "03", title: "Water Stewardship", description: "Install zero liquid discharge (ZLD) system with multi-effect evaporator and condensate recovery for process water reuse." },
  { number: "04", title: "Green Chemistry Adoption", description: "Develop solvent-free and biocatalytic process alternatives for key product lines, reducing E-factor and environmental footprint." },
  { number: "05", title: "Emissions Control", description: "Upgrade scrubber systems and install continuous emissions monitoring for VOC and particulate control, exceeding regulatory standards." },
  { number: "06", title: "Community & Environment", description: "Partner with local environmental organizations for tree plantation drives, water conservation awareness, and educational outreach programs in Saykha." },
] as const;

export const QUALITY_STEPS = [
  { title: "Raw Material Verification", description: "Every incoming lot is sampled and tested against pre-approved specifications. Supplier qualification audits ensure supply chain integrity." },
  { title: "In-Process Quality Monitoring", description: "Critical process parameters (temperature, pressure, pH, reaction progress) are monitored and recorded at defined intervals throughout manufacturing." },
  { title: "Finished Product Analysis", description: "Comprehensive testing using GC, HPLC, Karl Fischer, FTIR, and wet chemistry methods. Results benchmarked against pharmacopoeia and internal standards." },
  { title: "Batch Documentation & Traceability", description: "Complete electronic batch records with full raw material traceability, deviation logs, and analytical data archived per document retention policy." },
  { title: "Stability & Shelf-Life Studies", description: "Accelerated and real-time stability studies conducted per ICH guidelines to establish shelf life, storage conditions, and packaging compatibility." },
] as const;
