import { base } from '../variations/content';
import seafood from '../../../assets/images/playground/editorial/seafood-homepage.webp';
import veterans from '../../../assets/images/playground/editorial/veterans-homepage.webp';

// Production homepage copy and image references from src/pages/press.astro.
export const organizations = [
  {
    "name": "AIDSVu",
    "logo": "images/case-logos/aidsvu.svg"
  },
  {
    "name": "Availity",
    "logo": "images/case-logos/availity-logo.svg"
  },
  {
    "name": "VyStar",
    "logo": "images/case-logos/logo-vystar-blue.svg"
  },
  {
    "name": "Trident",
    "logo": "images/case-logos/TridentFooterLogo.avif"
  },
  {
    "name": "KLS Martin",
    "logo": "images/case-logos/kls-margin-logo_gray.svg"
  },
  {
    "name": "Regency Centers",
    "logo": "images/case-logos/regency-centers.svg"
  },
  {
    "name": "Beeline",
    "logo": "images/case-logos/beeline-logo-vector.svg"
  },
  {
    "name": "American Heart Association",
    "logo": "images/case-logos/AHA_Full.svg"
  },
  {
    "name": "TEA",
    "logo": "images/case-logos/tea-logo.png"
  },
  {
    "name": "K9s",
    "logo": "images/case-logos/k9s-logo-white-ne.svg"
  },
  {
    "name": "IPFS",
    "logo": "images/case-logos/IPFS_Logo-white.svg"
  }
];

export const projects = [
  {
    name: 'insurance',
    featured: true,
    "kicker": "Regulated insurance",
    "title": "Connecting agents, members, and underwriting through shared operations.",
    "details": [
      "Business workshops",
      "Agent and member experiences",
      "Underwriting workflows",
      "Conceptual product design"
    ],
    visual: {
      image: { src: `${base}images/case-studies/home/insurance-dark-wall.png`, width: 2368, height: 1579 },
      alt: 'Insurance member portal on a monitor against a dark wall.',
      position: 'center 24.9%',
    },
  },
  {
    name: 'franchise',
    featured: true,
    "kicker": "Franchise operations",
    "title": "Designing around the work of managing commercial fence projects.",
    "details": [
      "Bid Management",
      "Reporting & Forecasting",
      "Analytics",
      "Franchise Expansion & Growth"
    ],
    visual: {
      image: { src: `${base}images/case-studies/home/fence-shot.png`, width: 2368, height: 1579 },
      alt: 'Fence operations dashboard showing close rates and a sales map.',
    },
  },
  {
    name: 'seafood',
    "kicker": "Seafood supply chain",
    "title": "Supporting complex production and distribution activities through software.",
    "details": [
      "Food distribution",
      "Global supply chain operations",
      "Production scheduling",
      "Workflow design"
    ],
    visual: {
      image: seafood,
      alt: 'Workers sorting shellfish on a processing line.',
      position: '30% 23%',
    },
  },
  {
    name: 'veterans',
    "kicker": "Veteran services data",
    "title": "Making sensitive intake and data management more usable.",
    "details": [
      "Veteran services",
      "Secure intake workflows",
      "Sensitive data management",
      "Reporting systems"
    ],
    visual: {
      image: veterans,
      alt: 'A service dog alongside its handler.',
      position: '57% 53%',
    },
  },
  {
    name: 'studio',
    featured: true,
    kicker: 'Studio',
    title: 'I created Studio to reimagine how organizations explore, design, and build software with AI.',
    context: 'A product workspace created at feature[23].',
    details: [
      'Product vision & strategy',
      'Product knowledge systems',
      'AI-enabled product development',
      'Design systems & governance',
    ],
    visual: {
      image: { src: `${base}images/case-studies/home/studio.png`, width: 2368, height: 1579 },
      alt: 'The Studio product workspace displayed on a desktop monitor.',
      position: 'center 16%',
    },
  },
];

export const practice = [
  {
    "eyebrow": "Momentum",
    "labelLines": [
      "Chief Product Designer",
      "at feature[23]"
    ],
    "text": "Built and scaled the practice around connecting business, people, product, and delivery.",
    "outlineImage": "images/home-v3/practice/practice-rocket-outline.svg",
    "detailImage": "images/home-v3/practice/practice-rocket-detail.png"
  },
  {
    "eyebrow": "Long view",
    "labelLines": [
      "17+ years across",
      "product and design"
    ],
    "text": "Across startups and enterprise organizations, I’ve helped leaders set clearer priorities when the stakes are high.",
    "outlineImage": "images/home-v3/practice/practice-telescope-outline.svg",
    "detailImage": "images/home-v3/practice/practice-telescope-detail.png"
  },
  {
    "eyebrow": "On course",
    "labelLines": [
      "Systems-led, people-first",
      "operating model"
    ],
    "text": "Built a model for understanding the organization before shaping the product around it.",
    "outlineImage": "images/home-v3/practice/practice-helmet-outline.svg",
    "detailImage": "images/home-v3/practice/practice-helmet-detail.png"
  }
];

export const approach = [
  {
    "graphic": "direction",
    "label": "Business context",
    "title": "Set the business direction.",
    "description": "Understand what the organization is trying to achieve, how success is measured, and what is getting in the way before deciding what should change.",
    "matrix": [
      [1, 1, 3, 1, 1],
      [1, 1, 1, 3, 1],
      [3, 3, 3, 3, 3],
      [1, 1, 1, 3, 1],
      [1, 1, 3, 1, 1],
    ],
    "hoverOrder": [
      [3, 1], [3, 2], [3, 3], [1, 3], [5, 3],
      [2, 4], [4, 4], [3, 4], [3, 5],
    ],
  },
  {
    "graphic": "reality",
    "label": "People and work",
    "title": "Understand the operating reality.",
    "description": "See how people, teams, activities, decisions, and constraints interact before shaping the product around them.",
    "matrix": [
      [3, 3, 1, 2, 2],
      [3, 2, 1, 3, 3],
      [1, 1, 2, 1, 1],
      [2, 3, 3, 1, 2],
      [1, 3, 3, 1, 3],
    ],
    "hoverOrder": [
      [1, 1], [1, 2], [2, 1], [4, 2], [5, 2],
      [5, 3], [4, 3], [2, 4], [2, 5], [5, 5],
    ],
  },
  {
    "graphic": "formation",
    "label": "Product and delivery",
    "title": "Build the system to deliver it.",
    "description": "Connect product direction, concepts, workflows, standards, and implementation so intent survives the move into delivery.",
    "matrix": [
      [1, 1, 1, 1, 1],
      [1, 2, 2, 2, 2],
      [1, 2, 3, 3, 3],
      [1, 2, 3, 4, 3],
      [1, 2, 3, 3, 3],
    ],
    "hoverOrder": [
      [3, 3], [3, 5], [5, 5], [5, 3],
      [3, 4], [4, 5], [5, 4], [4, 3], [4, 4],
    ],
  },
] as const;

export const focus = [
  {
    "title": "Operating Model",
    "description": "Understand the organization behind the product: its goals, people, activities, constraints, and capacity to change.",
    "href": "/operating-model",
    "expression": "continuity"
  },
  {
    "title": "Direction & Prioritization",
    "description": "Decide what is worth pursuing before time and money harden the wrong path.",
    "href": "/direction-and-prioritization",
    "expression": "coherence"
  },
  {
    "title": "Standards & Scale",
    "description": "Make quality, accessibility, and sound judgment repeatable across teams.",
    "href": "/standards-and-scale",
    "expression": "emergence"
  },
  {
    "title": "AI-enabled Systems",
    "description": "Explore how AI changes the work, then shape the product around what is actually useful.",
    "href": "/ai-enabled-systems",
    "expression": "reconfiguration"
  }
];

export const engagements = [
  {
    "title": "Fractional Product Leadership",
    "cardFit": "Product leadership for organizations that need ongoing direction, stronger alignment, and a more coherent product practice without adding a full-time leadership role.",
    "conceptLabel": "Select ongoing partnership",
    "actorLabel": "an organization seeking fractional product leadership"
  },
  {
    "title": "Product Strategy",
    "cardFit": "Get clarity on important business opportunities, competing priorities, and product decisions. Establish a vision and a direction for your product before committing time, people, and investment.",
    "conceptLabel": "Focused advisory",
    "actorLabel": "a product leader seeking strategic support"
  },
  {
    "title": "Experience Innovation",
    "cardFit": "Explore new ways for products and services to support the people who depend on them. Rethink existing experiences, develop new concepts, and understand what those changes mean for the business and the people doing the work.",
    "conceptLabel": "Product & service experiences",
    "actorLabel": "a team exploring product and service experiences"
  },
  {
    "title": "AI Enablement",
    "cardFit": "Develop the capabilities your teams need to design and build products with AI. Connect product knowledge, design systems, tools, and working practices so teams can explore ideas earlier and maintain quality from concept through implementation.",
    "conceptLabel": "Capability & enablement",
    "actorLabel": "a team developing its AI capabilities"
  }
];

export const questions = [
  {
    "question": "Are you looking for a full-time role?",
    "answerPrefix": "No. I am happy in my current role at ",
    "answerLink": {
      "label": "feature[23]",
      "href": "https://www.feature23.com/"
    },
    "answerSuffix": ". I am open to select advisory, consulting, and fractional leadership engagements."
  },
  {
    "question": "When should a team reach out?",
    "answer": "When a decision has real consequences and the organization needs an experienced partner who can work with leaders and the teams doing the work."
  },
  {
    "question": "What kinds of teams are a fit?",
    "answer": "Organizations with complex products, cross-functional teams, and problems that cannot be solved by changing the interface alone."
  },
  {
    "question": "Is this strategy or execution support?",
    "answer": "Both. I am most useful when the same person needs to help shape the decision and stay involved as the team works through it."
  },
  {
    "question": "What work is not a fit?",
    "answer": "Brand identity, marketing collateral, quick production work, and isolated visual polish are not the fit, but I am open to conversation."
  }
];
