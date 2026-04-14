const PRODUCT_CATALOG = {
  "OCI Compute": {
    industries: ["Retail", "Manufacturing", "Telco", "Education"],
    painPoints: [
      "Cost Optimization",
      "Legacy Modernization",
      "Scalable Application Delivery",
      "Business Continuity",
    ],
    strengths: [
      "flexible compute shapes aligned to workload demand",
      "predictable price-performance for mixed estates",
    ],
  },
  "Autonomous DB": {
    industries: ["Banking", "Healthcare", "Government", "Retail"],
    painPoints: [
      "Data Security & Compliance",
      "Operational Visibility",
      "Legacy Modernization",
    ],
    strengths: [
      "self-managing data services with reduced operational overhead",
      "built-in performance, patching, and resilience for critical systems",
    ],
  },
  "OCI Security/Vault": {
    industries: ["Banking", "Government", "Healthcare", "Telco"],
    painPoints: [
      "Data Security & Compliance",
      "Business Continuity",
      "Operational Visibility",
    ],
    strengths: [
      "centralized secrets, keys, and encryption policies",
      "security controls that support regulated operating models",
    ],
  },
  "OCI AI Services": {
    industries: ["Retail", "Healthcare", "Education", "Government"],
    painPoints: ["AI Innovation", "Operational Visibility"],
    strengths: [
      "ready-to-consume AI services for document, vision, and language workflows",
      "faster AI adoption without standing up a full ML platform",
    ],
  },
  "OCI Kubernetes": {
    industries: ["Retail", "Manufacturing", "Telco", "Education"],
    painPoints: [
      "Scalable Application Delivery",
      "Legacy Modernization",
      "Business Continuity",
    ],
    strengths: [
      "managed Kubernetes for faster release cycles",
      "resilient container orchestration for digital channels",
    ],
  },
  "Object Storage": {
    industries: ["Retail", "Healthcare", "Government", "Education"],
    painPoints: ["Cost Optimization", "Business Continuity", "AI Innovation"],
    strengths: [
      "durable storage with a cost profile suited to large datasets and backups",
      "foundation for retention, archival, and analytics workloads",
    ],
  },
  Exadata: {
    industries: ["Banking", "Healthcare", "Government"],
    painPoints: [
      "Legacy Modernization",
      "Data Security & Compliance",
      "Operational Visibility",
    ],
    strengths: [
      "high-performance Oracle Database consolidation",
      "enterprise-grade scale for core transactional systems",
    ],
  },
  "Data Safe": {
    industries: ["Banking", "Healthcare", "Government"],
    painPoints: ["Data Security & Compliance", "Operational Visibility"],
    strengths: [
      "continuous visibility into sensitive data posture",
      "assessment and masking capabilities for audit-heavy environments",
    ],
  },
  "OCI Functions": {
    industries: ["Retail", "Education", "Telco"],
    painPoints: [
      "Scalable Application Delivery",
      "Cost Optimization",
      "AI Innovation",
    ],
    strengths: [
      "event-driven automation without idle infrastructure cost",
      "fast integration patterns for backend workflows",
    ],
  },
  "OCI Data Science": {
    industries: ["Retail", "Healthcare", "Manufacturing", "Telco"],
    painPoints: ["AI Innovation", "Operational Visibility"],
    strengths: [
      "governed experimentation and model lifecycle support",
      "accelerated path from ML prototype to production operations",
    ],
  },
};

const PAIN_POINT_INTENT = {
  "Data Security & Compliance":
    "prove to stakeholders that risk, governance, and audit readiness can improve without slowing innovation",
  "Cost Optimization":
    "lower run-rate spend while preserving headroom for growth and modernization",
  "Legacy Modernization":
    "move away from brittle legacy estates without disrupting core services",
  "AI Innovation":
    "introduce high-value AI capabilities that reach production quickly",
  "Business Continuity":
    "strengthen resilience, backup posture, and service availability",
  "Operational Visibility":
    "surface clearer operational insight so teams can act before issues escalate",
  "Scalable Application Delivery":
    "speed up release velocity while keeping platforms stable under demand spikes",
};

const BUDGET_POSITIONING = {
  Small: "with a focused first phase and clear quick wins",
  Medium: "with a balanced roadmap that improves value within the current planning cycle",
  Large: "with room to deliver both immediate gains and a broader platform shift",
  Strategic: "with a transformation agenda that can scale across multiple business units",
};

const COMPANY_SIZE_STYLE = {
  Startup: "keep the footprint lean and automate aggressively from day one",
  "Mid-Market": "standardize operations without overbuilding the platform",
  Enterprise: "govern at scale across mission-critical workloads and multiple stakeholders",
};

function rankProducts(industry, painPoint) {
  return Object.entries(PRODUCT_CATALOG)
    .map(([name, product]) => {
      let score = 0;
      if (product.industries.includes(industry)) score += 3;
      if (product.painPoints.includes(painPoint)) score += 5;
      return { name, score, ...product };
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, 3);
}

export function generatePitch({
  industry,
  companySize,
  painPoint,
  budget,
}) {
  const rankedProducts = rankProducts(industry, painPoint);
  const recommendedProducts = rankedProducts.map((product) => product.name);
  const strengths = rankedProducts.flatMap((product) => product.strengths).slice(0, 3);
  const summary = `${industry} teams dealing with ${painPoint.toLowerCase()} should lead with ${recommendedProducts.join(
    ", ",
  )}.`;

  const pitchText = `For this ${companySize.toLowerCase()} ${industry.toLowerCase()} customer, OCI is a strong fit because it can ${PAIN_POINT_INTENT[
    painPoint
  ]}. We would position ${recommendedProducts.join(
    ", ",
  )} as the core solution set, showing how Oracle can ${COMPANY_SIZE_STYLE[
    companySize
  ]} ${BUDGET_POSITIONING[budget]}. The message to the customer is that OCI gives them a secure, enterprise-grade platform with commercial flexibility, so they can solve ${painPoint.toLowerCase()} now and still create a foundation for future growth.`;

  const keyPoints = [
    `Lead with ${recommendedProducts[0]} to address ${painPoint.toLowerCase()} in the ${industry.toLowerCase()} context.`,
    `Highlight ${strengths[0]} and ${strengths[1]} as differentiators against slower, more fragmented alternatives.`,
    `Anchor the close around a phased OCI roadmap that helps the customer ${PAIN_POINT_INTENT[
      painPoint
    ]}.`,
  ];

  return {
    industry,
    companySize,
    painPoint,
    budget,
    recommendedProducts,
    pitchText,
    keyPoints,
    summary,
  };
}
