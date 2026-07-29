export const MANUFACTURING_STEPS = [
  {
    step: 1,
    title: "Raw Material Sourcing",
    description:
      "Sourcing certified raw materials from globally verified suppliers with strict quality documentation.",
    duration: "Week 1",
  },
  {
    step: 2,
    title: "Quality Testing",
    description:
      "Incoming raw materials undergo comprehensive quality testing in our advanced QC laboratory.",
    duration: "Week 2",
  },
  {
    step: 3,
    title: "Reaction & Synthesis",
    description:
      "Controlled chemical synthesis in precision reactors under monitored temperature and pressure conditions.",
    duration: "Week 3-4",
  },
  {
    step: 4,
    title: "Purification & Distillation",
    description:
      "Advanced purification through distillation, filtration, and crystallization to achieve required purity.",
    duration: "Week 5",
  },
  {
    step: 5,
    title: "Quality Assurance",
    description:
      "Final product testing against specifications with full analytical certification and batch records.",
    duration: "Week 6",
  },
  {
    step: 6,
    title: "Packaging & Dispatch",
    description:
      "Safe packaging in certified containers with labeling, documentation, and scheduled dispatch.",
    duration: "Week 7",
  },
] as const;

export const CAPABILITIES = [
  {
    title: "Batch Production",
    description: "Flexible batch sizes from 100L to 10,000L per run",
    icon: "batch",
  },
  {
    title: "Custom Synthesis",
    description: "Tailored chemical synthesis to meet specific client requirements",
    icon: "custom",
  },
  {
    title: "Scale-Up",
    description: "Pilot to production scale-up with validated processes",
    icon: "scale",
  },
  {
    title: "Contract Manufacturing",
    description: "End-to-end toll manufacturing services for partners",
    icon: "contract",
  },
  {
    title: "R&D Support",
    description: "Dedicated R&D lab for formulation development and optimization",
    icon: "rd",
  },
  {
    title: "Regulatory Compliance",
    description: "Full documentation support for REACH, GHS, and MSDS",
    icon: "regulatory",
  },
] as const;