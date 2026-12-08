import { base } from '../components/playground/variations/content';

export const workWithMePath = `${base}work-with-me/`;
export const deliveryUrl = 'https://www.feature23.com/';

const email = 'mailto:hello@danmalarkey.com';
export const inquiry = (subject: string, prompt: string) =>
  `${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Dan,\n\n${prompt}\n\nThanks,`)}`;

export const conversations = {
  discovery: {
    title: 'Discuss an engagement',
    duration: '25 minutes',
    price: 'Complimentary',
    href: inquiry('Introductory conversation', "I’d like to discuss whether working together makes sense.\n\nOrganization:\nInitiative and timing:"),
  },
  advisory: {
    title: 'Strategic advisory',
    duration: '60 minutes',
    price: '$400',
    currency: 'USD',
    href: inquiry('Strategic advisory session', "I’d like to request a 60-minute strategic advisory session.\n\nThe challenge, opportunity, or decision:\nWhat I’d like to work through:\nMy time zone:"),
  },
};

interface Offering {
  id: 'fractional-product-leadership' | 'product-strategy' | 'experience-innovation' | 'ai-enablement';
  title: string;
  proposition: string;
  narrative: string[];
  focusAreas: string[];
  collaboration: { label: string; description: string }[];
  outcome: string;
  details: string;
  deliverables: string[];
  action: string;
}

export const offerings: Offering[] = [
  {
    id: 'fractional-product-leadership',
    title: "Fractional Product & Design Leadership",
    proposition: "A design executive on your leadership team.",
    narrative: [
      "I work as part of your leadership team, bringing design expertise into the commercial, product, and organizational decisions that shape your company.",
      "Whether you're establishing a design function, developing an existing department, or navigating a period of growth, I provide executive leadership while remaining connected to the people and work responsible for realizing your ambitions.",
    ],
    focusAreas: [
      "Executive design leadership and strategy.",
      "Design department formation, structure, and growth.",
      "Hiring, talent development, and mentorship.",
      "Cross-functional alignment and collaboration.",
      "Design standards, systems, and governance.",
      "Organizational culture and innovation practices.",
    ],
    collaboration: [
      {
        label: "Executive leadership.",
        description: "Represent design in leadership decisions, contribute to business and product strategy, and connect design investments to organizational priorities.",
      },
      {
        label: "Department development.",
        description: "Establish or evolve the design function, including its mandate, structure, responsibilities, and capacity for growth. As a department grows, this can include clarifying which decisions belong to design and which it shares with other functions.",
      },
      {
        label: "People and talent.",
        description: "Develop existing practitioners, identify capability gaps, support hiring, and prepare people for greater responsibility.",
      },
      {
        label: "Organizational alignment.",
        description: "Improve how leadership, product, design, engineering, and other business functions make decisions and work together.",
      },
      {
        label: "Standards and governance.",
        description: "Establish design principles, systems, accessibility standards, and quality practices that support consistency as the organization grows.",
      },
      {
        label: "Culture and innovation.",
        description: "Develop the conditions, practices, and working environments that enable people to explore ideas and realize them.",
      },
    ],
    outcome: "An experienced design executive invested in your organization's performance, the development of your people, and the contribution design makes to your business. Establish the leadership and capabilities needed to sustain a stronger design practice over time.",
    details: "An ongoing fractional executive relationship. We establish my mandate, responsibilities, involvement in leadership decisions, and time commitment around the needs of your organization.",
    deliverables: [
      "Design department strategy and mandate.",
      "Organizational structure and responsibility models.",
      "Talent development and hiring plans.",
      "Design standards and governance frameworks.",
      "Design and engineering collaboration models.",
      "Innovation practices and working environments.",
    ],
    action: "Discuss fractional leadership",
  },
  {
    id: 'product-strategy',
    title: "Product Strategy",
    proposition: "Investments that shape your business.",
    narrative: [
      "I work with leaders making consequential decisions about new commercial opportunities, existing products, and investments in technology.",
      "Together, we examine the market, the opportunity, the people it serves, and the organizational conditions required to make it successful.",
    ],
    focusAreas: [
      "Market and commercial opportunity analysis.",
      "Product vision and competitive positioning.",
      "Value propositions and business models.",
      "Build, buy, or partner evaluations.",
      "Product portfolio and commercial viability assessments.",
      "Investment priorities and strategic roadmaps.",
    ],
    collaboration: [
      {
        label: "Market and opportunity analysis.",
        description: "Examine customer needs, competitive offerings, market conditions, and overlooked sources of commercial value.",
      },
      {
        label: "Product vision and positioning.",
        description: "Establish who a product serves, the value it provides, and how it can distinguish itself in the market.",
      },
      {
        label: "Commercial viability.",
        description: "Explore value propositions, business models, revenue opportunities, adoption considerations, and the assumptions behind them.",
      },
      {
        label: "Strategic alternatives.",
        description: "Determine whether to build, buy, partner, evolve an existing platform, or discontinue an investment. For a platform replacement, we can compare which capabilities you need to own, how each option fits your operations, and what a transition would involve.",
      },
      {
        label: "Product portfolio evaluation.",
        description: "Examine how existing and proposed offerings contribute to the broader objectives of the organization.",
      },
      {
        label: "Investment priorities.",
        description: "Establish which opportunities warrant further exploration, where to allocate resources, and what evidence is needed before committing.",
      },
    ],
    outcome: "A defensible basis for making product and investment decisions, with a clearer understanding of what to pursue, where to allocate resources, and what needs to be true for an investment to succeed.",
    details: "A focused strategic engagement involving the relevant decision-makers and practitioners. The research, exploration, and evaluation are shaped by the maturity of the opportunity and the significance of the investment.",
    deliverables: [
      "Market and opportunity assessments.",
      "Product vision and strategy.",
      "Value propositions and business model concepts.",
      "Build, buy, or partner recommendations.",
      "Investment priorities and strategic roadmaps.",
      "Validation strategies and success criteria.",
    ],
    action: "Discuss your strategy",
  },
  {
    id: 'experience-innovation',
    title: "Experience Innovation",
    proposition: "Expand the value your business offers.",
    narrative: [
      "I work with organizations looking to invent new products and services, differentiate existing offerings, or fundamentally improve how people experience their operations.",
      "By examining human activities and the concepts that shape them, we can discover opportunities that conventional approaches to product and service improvement may overlook.",
    ],
    focusAreas: [
      "Human activity and experience research.",
      "Unmet needs and opportunity discovery.",
      "New product and service invention.",
      "Conceptual design and product behavior.",
      "Commercial and operational experience innovation.",
      "Concept realization, experimentation, and evaluation.",
    ],
    collaboration: [
      {
        label: "Human activity and experience research.",
        description: "Understand what customers, employees, and other practitioners are trying to accomplish, how they work, and where existing experiences fall short.",
      },
      {
        label: "Opportunity discovery.",
        description: "Identify unmet needs, underserved activities, and opportunities to create new commercial or operational value.",
      },
      {
        label: "Product and service invention.",
        description: "Explore entirely new offerings, service models, and ways of addressing the needs of the people your organization serves.",
      },
      {
        label: "Conceptual design.",
        description: "Establish the concepts, relationships, activities, and behaviors that form the foundation of a product or service experience.",
      },
      {
        label: "Operational innovation.",
        description: "Reimagine business processes, internal platforms, decision-making activities, and the experiences through which work gets done. When work stalls between teams, we can examine what people need at each handoff and redesign how that information moves with the work.",
      },
      {
        label: "Concept realization and evaluation.",
        description: "Develop tangible concepts and working prototypes that allow people to experience, compare, and evaluate possibilities before significant investment.",
      },
    ],
    outcome: "New possibilities for revenue, differentiation, adoption, and operational performance, expressed through tangible concepts your organization can experience, evaluate, and develop further.",
    details: "Collaborative invention and exploration alongside your leaders, subject matter experts, practitioners, and the people your organization serves. My involvement can extend from initial discovery through the realization and evaluation of working concepts.",
    deliverables: [
      "Human activity and conceptual models.",
      "Customer and practitioner experience maps.",
      "Product and service concepts.",
      "Operational experience models.",
      "Interactive prototypes and working software concepts.",
      "Experimentation and evaluation findings.",
    ],
    action: "Discuss an opportunity",
  },
  {
    id: 'ai-enablement',
    title: "AI Enablement",
    proposition: "Build AI expertise across your organization.",
    narrative: [
      "I help leaders and practitioners develop the expertise to apply AI meaningfully within their organizations, extending what people can accomplish individually and collectively.",
      "Our work connects human expertise, organizational knowledge, intelligent systems, and the activities people perform. This can range from developing individual proficiency to creating sophisticated AI-enabled working environments.",
    ],
    focusAreas: [
      "Executive AI advisory and proficiency.",
      "Role-specific AI applications and expertise.",
      "Organizational knowledge architecture.",
      "AI-enabled workflows and automation.",
      "Agent development and orchestration.",
      "AI-enabled product and software creation.",
      "Verification, quality, and governance.",
    ],
    collaboration: [
      {
        label: "Executive AI advisory.",
        description: "Develop proficiency with AI, evaluate emerging technologies, and identify where intelligent systems can contribute to leadership and organizational decisions.",
      },
      {
        label: "Practitioner enablement.",
        description: "Help people apply AI to research, analysis, design, software creation, and other activities specific to their roles.",
      },
      {
        label: "Organizational knowledge.",
        description: "Structure company knowledge, domain expertise, documentation, and decision context so they can be effectively used by people and AI systems.",
      },
      {
        label: "Workflow design.",
        description: "Develop repeatable AI-enabled workflows that augment expertise, automate recurring activities, and connect work across systems. For example, a team preparing a project brief could check it against internal standards and flag questions for a practitioner to resolve.",
      },
      {
        label: "Agents and orchestration.",
        description: "Explore and develop intelligent agents, context engineering practices, tool integrations, and coordination between specialized systems.",
      },
      {
        label: "AI-enabled software creation.",
        description: "Enable practitioners to develop working concepts, internal tools, prototypes, and software using AI-assisted development environments.",
      },
      {
        label: "Verification and governance.",
        description: "Establish practices for evaluating outputs, protecting organizational knowledge, maintaining quality, and determining where human judgment is required.",
      },
    ],
    outcome: "Practical AI capabilities developed around the activities and knowledge of your organization, with the expertise and working practices your people need to continue advancing them independently.",
    details: "Hands-on collaboration with leaders and practitioners. We identify meaningful applications, develop working solutions, evaluate their effectiveness, and establish the knowledge and practices necessary for continued adoption.",
    deliverables: [
      "AI adoption strategies and capability assessments.",
      "Role-specific AI working practices.",
      "Organizational knowledge architectures.",
      "Reusable AI-enabled workflows.",
      "Agents and orchestration systems.",
      "Working software and internal tools.",
      "Verification and governance frameworks.",
    ],
    action: "Discuss AI enablement",
  },
];

export const startingPoints = [
  "You're considering a new product or commercial opportunity.",
  "You're questioning the direction of an existing investment.",
  "You're navigating an organizational or leadership challenge.",
  "You're exploring how AI could support your work.",
];

export const sessionDetails = [
  "Preliminary review of your submitted context.",
  "A dedicated working session.",
  "A written summary of recommendations and considerations.",
];

export const selectedExperience = [
  {
    id: "leadership",
    lead: "As the founding designer at feature[23], I've built a design practice that spans business and product strategy, experience innovation, and software realization.",
    body: [
      "Today, I lead the design department, developing our people, evolving how we practice design, and expanding the role design plays in the growth of our organization and the businesses we serve.",
    ],
  },
  {
    id: "insurance",
    title: "Bringing a new insurance platform to market",
    body: [
      "Working alongside the leadership of an emerging homeowners insurance business, I helped shape the digital platform supporting its distribution network and insurance operations.",
      "The work involved connecting agent onboarding, quoting, underwriting, and policy administration into an experience capable of supporting a new insurance operation and its continued growth.",
    ],
  },
  {
    id: "franchise",
    title: "Reimagining commercial franchise operations",
    body: [
      "Working with business leaders and franchisees, I've helped extend an established platform into commercial operations, addressing how opportunities are identified, assigned, estimated, and pursued.",
      "The work extends into the financial and operational activities involved in managing and delivering commercial jobs.",
    ],
  },
  {
    id: "studio",
    title: "Advancing software creation with AI",
    body: [
      "I developed Studio to bring product knowledge, conceptual design, interactive exploration, and AI-enabled development into a shared working environment.",
      "Introduced across active client initiatives at feature[23], Studio allows practitioners to explore and realize product concepts through software while maintaining a connection to the knowledge and decisions behind them.",
    ],
  },
];

export const deliveryCapabilities = [
  'Custom software development',
  'Software architecture and engineering',
  'Product design and development',
  'Platform modernization',
  'AI engineering and integrations',
  'Ongoing software evolution and support',
];

export const questions = [
  {
    question: "Can you work alongside our existing teams and partners?",
    answer: "Yes. I can work directly with your leadership, internal practitioners, and external partners, complementing the expertise already available within your organization.",
  },
  {
    question: "Do you work with organizations without an established design department?",
    answer: "Yes. I can help establish the function, determine its responsibilities, and develop the people and practices it needs.",
  },
  {
    question: "Do you work exclusively with technology companies?",
    answer: "No. My practice spans industries, including organizations developing new offerings, improving internal operations, and introducing technology into established businesses.",
  },
  {
    question: "How are engagements priced?",
    answer: "Engagements are individually scoped based on the nature of the work, responsibilities, and required time commitment. Strategic advisory is available at a fixed price.",
  },
  {
    question: "What happens during the introductory conversation?",
    answer: "We'll spend 25 minutes discussing what you're pursuing, where you need expertise, and whether there's an opportunity to work together.",
  },
  {
    question: "What is your availability?",
    answer: "I take on select engagements alongside my executive responsibilities at feature[23]. Availability and involvement are agreed before an engagement begins.",
  },
];
