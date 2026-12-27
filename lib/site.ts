// ---------------------------------------------------------------------------
// Company details and page copy. The header imports this file, so its contents
// can end up in browser code: do not store UEI, CAGE, or other
// unapproved details here, even if no page displays them.
// NAICS codes live in lib/naics.ts.
// ---------------------------------------------------------------------------

export const site = {
  name: "Norcrest Group LLC",
  shortName: "Norcrest Group",
  domain: "norcrestgroupllc.com",
  url: "https://norcrestgroupllc.com",
  eyebrow: "Government & Commercial Contracting",
  headline: "Information Technology & Professional Services",
  description:
    "Norcrest Group LLC provides IT services, infrastructure support, systems integration, and professional services to government agencies, prime contractors, and commercial organizations.",
  footerTagline: "Information Technology | Infrastructure | Professional Services",

  contact: {
    name: "Godspower Irefin",
    title: "CEO",
    email: "g_irefin@norcrestgroupllc.com",
    phone: "+1 (617) 380-8491",
    website: "www.norcrestgroupllc.com",
  },

  services: [
    {
      title: "IT Services & Systems Integration",
      body: "IT support, systems administration, network services and technology implementation.",
      icon: "network",
    },
    {
      title: "Cloud & Infrastructure Services",
      body: "Cloud operations, data center support, infrastructure management and system monitoring.",
      icon: "servers",
    },
    {
      title: "Cybersecurity & Compliance",
      body: "Security assessments, vulnerability management, access controls and compliance support.",
      icon: "lock",
    },
    {
      title: "Software Development & Automation",
      body: "Software development, application integration, scripting and workflow automation.",
      icon: "code",
    },
    {
      title: "Program & Project Management",
      body: "Project planning, coordination, risk management and reporting.",
      icon: "schedule",
    },
    {
      title: "Professional & Operational Services",
      body: "Technical consulting, operational support, procurement and administrative services.",
      icon: "advisory",
    },
  ],

  // Home page, "Our Approach"
  approach: [
    {
      title: "Clear communication",
      body: "One point of contact and regular status updates.",
    },
    {
      title: "Structured execution",
      body: "Scope, schedule and acceptance criteria agreed in writing before work starts.",
    },
    {
      title: "Security",
      body: "Access and data handling requirements considered at every stage of the work.",
    },
    {
      title: "Documentation",
      body: "Decisions, changes and completed work recorded as they happen.",
    },
  ],

  // Capabilities page, "Government contracting & teaming"
  teaming: [
    {
      title: "Direct contracting",
      body: "Government agencies and commercial organizations can contract with us directly for IT and professional services.",
    },
    {
      title: "Subcontracting",
      body: "Prime contractors can bring us in to support a defined part of a larger scope of work.",
    },
    {
      title: "Teaming arrangements",
      body: "Industry partners can approach us about pursuing an opportunity together, with roles and responsibilities agreed in writing.",
    },
  ],

  about: {
    intro:
      "Technology and professional services for government and commercial organizations.",
    paragraphs: [
      "Norcrest Group LLC is a technology and professional services company focused on supporting government and commercial organizations. Our capabilities include information technology, cloud infrastructure, cybersecurity, software development, systems integration and operational support.",
      "We welcome opportunities to work with government agencies, prime contractors and industry partners through direct contracting, subcontracting and teaming arrangements. Our approach emphasizes accountability, security, quality and reliable service delivery.",
    ],
    differentiators: [
      "One accountable point of contact from award through closeout",
      "Written scope, schedule, and acceptance criteria before work starts",
      "Documented processes and regular reporting from day one",
      "Right-sized team with no layers of hand-off",
      "Security and compliance treated as deliverables, not afterthoughts",
    ],
  },
} as const;
