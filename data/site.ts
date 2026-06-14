export const site = {
  name: "Metti Law Firm",
  legalName: "Metti Tadele Law Firm",
  shortName: "Metti Law Firm",
  domain: "https://www.mettita.com",
  description:
    "Metti Law Firm is a full-service law firm in Ethiopia providing practical legal counsel to businesses, investors, institutions, NGOs, and organizations.",
  address: {
    line1: "Bole Road, Genet Limat Building",
    line2: "4th Floor, Office Suite 007",
    poBox: "P.O. Box 40872",
    city: "Addis Ababa",
    country: "Ethiopia",
  },
  email: "info@mettita.com",
  phone: "+251 911 752 169",
  phoneRaw: "+251911752169",
  whatsappRaw: "251911752169",
  disclaimer:
    "The material contained on this website is for general information purposes only and does not constitute legal or other professional advice. Specific legal advice should be sought on any particular matter. Any and all information is subject to change without notice. No liability whatsoever is accepted by Metti Tadele for any action taken in reliance on the information on this site.",
  refinedDisclaimer:
    "The material contained on this website is provided for general information purposes only and does not constitute legal or other professional advice. Specific legal advice should be sought in relation to any particular matter. All information is subject to change without notice. Metti Law Firm accepts no liability for any action taken or not taken in reliance on the information contained on this website.",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Legal Services", href: "/legal-services" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Insights", href: "/resources/insights" },
      { label: "Laws & Policies", href: "/resources/laws-and-policies" },
      { label: "Institutions Directory", href: "/resources/institutions" },
      { label: "Legal Updates Newsletter", href: "/resources/newsletter" },
    ],
  },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    title: "Banking & Financial Services",
    tagline: "Legal Support for Financial Transactions and Compliance",
    category: "Finance & Investment",
    summary:
      "We assist clients with banking, finance, insurance, shareholder loans, foreign financing, foreign exchange considerations, financial compliance, and related regulatory issues.",
    helps: "Banks, investors, insurers, lenders, borrowers, companies, and institutions managing financial transactions or compliance matters.",
  },
  {
    title: "Construction & Infrastructure",
    tagline: "Legal Guidance for Projects, Contracts, and Delivery",
    category: "Projects & Infrastructure",
    summary:
      "We advise developers, contractors, investors, project owners, and other stakeholders on tender documents, construction contracts, risk allocation, claims, implementation, and dispute prevention.",
    helps: "Developers, contractors, project owners, infrastructure investors, and organizations involved in major construction or public works.",
  },
  {
    title: "Corporate Services",
    tagline: "Structuring, Compliance, and Commercial Legal Support",
    category: "Corporate & Commercial",
    summary:
      "We support company formation, governance, commercial contracts, licensing, mergers and acquisitions, restructuring, shareholder matters, corporate finance, and ongoing compliance.",
    helps: "Local companies, foreign investors, startups, boards, shareholders, and growing businesses.",
  },
  {
    title: "Dispute Resolution",
    tagline: "Strategic Support for Commercial and Institutional Disputes",
    category: "Disputes",
    summary:
      "We support clients in negotiation, mediation, arbitration, litigation, settlement strategy, document preparation, enforcement-related guidance, and dispute prevention.",
    helps: "Businesses, institutions, employers, contractors, investors, and organizations facing legal disagreement or commercial conflict.",
  },
  {
    title: "Employment",
    tagline: "Practical Legal Support for Workplace Relations",
    category: "Employment & Labour",
    summary:
      "We assist with employment contracts, workplace policies, staff manuals, work rules, termination matters, labour disputes, collective bargaining, union-related issues, and compliance.",
    helps: "Employers, HR teams, companies, NGOs, institutions, and organizations managing workforce issues in Ethiopia.",
  },
  {
    title: "Energy & Mining",
    tagline: "Legal Advisory for Regulated Resource Projects",
    category: "Regulated Sectors",
    summary:
      "We provide legal support for energy, renewable resources, mining, infrastructure, licensing, project documentation, government permits, taxation considerations, and transactions.",
    helps: "Energy companies, mining-sector investors, project developers, financiers, and regulated-resource operators.",
  },
  {
    title: "Intellectual Property & Technology",
    tagline: "Protecting Innovation and Intangible Assets",
    category: "Technology & IP",
    summary:
      "We assist with trademark and patent registration support, IP licensing, enforcement, technology transfer agreements, software-related contracts, and protection of intangible assets.",
    helps: "Technology companies, creators, brands, software businesses, manufacturers, and organizations protecting intellectual property.",
  },
  {
    title: "Project Finance, PPP & Public Procurement",
    tagline: "Legal Structuring for Public and Private Projects",
    category: "Projects & Infrastructure",
    summary:
      "We advise on project finance, public-private partnerships, procurement, infrastructure projects, cross-border financing, contract negotiation, foreign exchange considerations, taxation, and approvals.",
    helps: "Project sponsors, bidders, contractors, financiers, public-private partnerships, and infrastructure stakeholders.",
  },
  {
    title: "Real Estate & Property",
    tagline: "Legal Support for Land, Development, and Property Transactions",
    category: "Property",
    summary:
      "We assist with due diligence on land and leasehold rights, real estate development, property transactions, project financing, contracts, and property-related disputes.",
    helps: "Developers, investors, owners, lessees, project companies, and hospitality or industrial operators.",
  },
  {
    title: "Regulatory & Government Affairs",
    tagline: "Navigating Compliance, Licensing, and Public Institutions",
    category: "Regulatory",
    summary:
      "We help clients understand and respond to legal and regulatory requirements, including licensing, administrative representation, public-institution communication, compliance, tax, customs, and competition matters.",
    helps: "Companies, investors, NGOs, institutions, and regulated-sector operators engaging with public authorities.",
  },
  {
    title: "Tax & Customs",
    tagline: "Compliance, Advisory, and Dispute Support",
    category: "Tax & Customs",
    summary:
      "We advise on tax and customs compliance, audit preparedness, customs issues, administrative disputes, tax-related documentation, and representation in appropriate proceedings.",
    helps: "Importers, exporters, manufacturers, investors, NGOs, companies, finance teams, and businesses with tax or customs exposure.",
  },
  {
    title: "Trade Practice & Anti-Trust",
    tagline: "Competition Compliance and Market Conduct Advisory",
    category: "Regulatory",
    summary:
      "We support trade practice, competition, anti-trust compliance, merger notification, unfair competition concerns, consumer protection considerations, and review of commercial arrangements.",
    helps: "Companies, distributors, market entrants, merging businesses, regulated firms, and commercial partners.",
  },
  {
    title: "Aviation Law",
    tagline: "Legal Support for Aircraft Transactions and Regulatory Matters",
    category: "Regulated Sectors",
    summary:
      "We assist with aircraft transactions, leasing, financing, registration, deregistration, repossession-related issues, regulatory requirements, and authority coordination.",
    helps: "Aviation operators, leasing companies, financiers, aircraft owners, and international aviation-sector clients.",
  },
  {
    title: "Hospitality & Leisure",
    tagline: "Legal Advisory for Hotels, Resorts, and Leisure Projects",
    category: "Hospitality",
    summary:
      "We provide support for management agreements, real estate-related matters, corporate structuring, tax considerations, intellectual property protection, local partner arrangements, and project documentation.",
    helps: "Hotels, resorts, developers, investors, operators, leisure businesses, and hospitality-sector partners.",
  },
  {
    title: "ICT & Telecom",
    tagline: "Legal Support for Technology and Communications Businesses",
    category: "Technology & IP",
    summary:
      "We assist technology, telecom, digital platform, and ICT-related businesses with investment eligibility, contract review, telecom provider agreements, data and hosting-related risk, platform compliance, and regulatory advisory.",
    helps: "Telecom operators, tech companies, digital platforms, software providers, ICT investors, and online businesses.",
  },
  {
    title: "Manufacturing & Industries",
    tagline: "Legal Support for Industrial Operations",
    category: "Industry",
    summary:
      "We support business setup, lease agreements, construction contracts, sales agreements, technology transfer, tax and customs compliance, regulatory representation, liquidation, and winding-up matters.",
    helps: "Manufacturers, industrial operators, factories, investors, importers, exporters, and supply-chain companies.",
  },
  {
    title: "NGOs and Not-for-Profit Organizations",
    tagline: "Compliance, Governance, and Operational Legal Support",
    category: "NGOs",
    summary:
      "We assist NGOs and not-for-profit organizations with legal documentation, compliance, registration-related matters, governance, contracts, employment issues, regulatory communication, and risk management.",
    helps: "NGOs, charities, civil society organizations, foundations, associations, donors, and not-for-profit operators.",
  },
];

export const team = [
  {
    name: "Metti Tadele",
    role: "Managing Partner",
    bio: [
      "Metti Tadele is the Managing Partner of Metti Law Firm. Her practice focuses on corporate and commercial law, mergers and acquisitions, anti-trust and competition matters, banking, infrastructure, and project-related legal advisory.",
      "She is recognized for a practical and thoughtful approach to legal service, helping clients understand complex legal issues and structure their business decisions with greater clarity. Her work supports clients across transactions, regulatory matters, business structuring, and strategic legal risk management.",
      "She holds a Master of Laws (LLM) in International Trade Law and a Bachelor of Laws (LLB) from Adam University, Faculty of Law.",
    ],
    initials: "MT",
  },
  {
    name: "Endegna Gizachew",
    role: "Corporate Lawyer",
    bio: [
      "Endegna Gizachew is a corporate lawyer with experience across legal practice, academic work, and in-house legal advisory. His background gives him a practical understanding of both legal analysis and the commercial realities faced by businesses and institutions.",
      "His areas of work include investment and regulatory matters, mergers and acquisitions, commercial contracts, public procurement, energy, project finance, and arbitration. He supports clients in navigating complex legal requirements, structuring transactions, and managing regulatory and contractual risk.",
      "He holds LL.M degrees in International Economic and Business Law and International Dispute Settlement Law.",
    ],
    initials: "EG",
  },
  {
    name: "Blen Abera",
    role: "Senior Associate",
    bio: [
      "Blen Abera advises clients on corporate and commercial legal matters, with a focus on investment structuring, regulatory due diligence, legal opinions, and transaction document drafting.",
      "She has supported clients across sectors including energy, manufacturing, logistics, information technology, and finance. Her work combines careful legal review with practical documentation support for clients handling business, investment, and regulatory matters in Ethiopia.",
      "She holds an LLB from Addis Ababa University and an LLM in International Economic Law.",
    ],
    initials: "BA",
  },
  {
    name: "Bemnet Ewnetu",
    role: "Business Development Manager",
    bio: [
      "Bemnet Ewnetu supports the firm’s client relationships, business development, service coordination, and communication. With more than ten years of experience in customer service, project management, and business development, she helps ensure that clients receive organized, responsive, and professional support throughout their engagement with the firm.",
      "Her multicultural background and experience across diverse professional settings contribute to the firm’s client-centered service approach.",
      "She holds a Bachelor of Arts in Political Science and International Relations and an MBA from Addis Ababa University, Faculty of Business and Economics.",
    ],
    initials: "BE",
  },
  {
    name: "Zenash Bekele",
    role: "Finance and Administration Head",
    bio: [
      "Zenash Bekele oversees finance and administrative functions at Metti Law Firm. She brings more than 20 years of experience in accounting, finance, and administration across private and non-profit settings.",
      "Her work supports the firm’s internal organization, finance management, billing processes, and operational reliability. She plays an important role in maintaining the administrative structure that supports effective client service.",
      "She holds a Bachelor of Arts in Accounting and a Bachelor of Science in Computer Science.",
    ],
    initials: "ZB",
  },
  {
    name: "Yonas Alemu",
    role: "Office Manager",
    bio: [
      "Yonas Alemu supports the day-to-day administration of the firm, including office coordination, finance support, accounting-related administration, and billing processes.",
      "His role helps ensure that internal operations remain organized and that client matters are supported by reliable administrative systems.",
      "He holds a Bachelor of Arts in Accounting.",
    ],
    initials: "YA",
  },
];

export const resourceCategories = [
  "Corporate & Commercial",
  "Investment",
  "Banking & Finance",
  "Construction & Infrastructure",
  "Employment & Labour",
  "Tax & Customs",
  "Dispute Resolution",
  "Regulatory & Government Affairs",
  "Real Estate & Property",
  "Energy & Mining",
  "Intellectual Property & Technology",
  "ICT & Telecom",
  "Aviation",
  "Hospitality & Leisure",
  "Manufacturing & Industry",
  "NGOs & Not-for-Profit Organizations",
];

export const laws = [
  {
    title: "Investment Proclamation No. 1180/2020",
    category: "Investment",
    type: "Proclamation",
    year: "2020",
    summary: "Core legal reference for investment activities, investment administration, and investor-facing regulatory considerations in Ethiopia.",
    url: "https://investethiopia.gov.et/resources/publications/",
    source: "Ethiopian Investment Commission",
    lastReviewed: "May 2026",
  },
  {
    title: "Investment Regulation No. 517/2022",
    category: "Investment",
    type: "Regulation",
    year: "2022",
    summary: "Selected investment regulation reference for investors assessing permitted areas, administration, and investment-related regulatory requirements.",
    url: "https://investethiopia.gov.et/resources/publications/",
    source: "Ethiopian Investment Commission",
    lastReviewed: "May 2026",
  },
  {
    title: "Special Economic Zone Proclamation No. 1322/2024",
    category: "Investment",
    type: "Proclamation",
    year: "2024",
    summary: "Reference for businesses and investors exploring special economic zone structures, incentives, operations, and compliance expectations.",
    url: "https://investethiopia.gov.et/resources/publications/",
    source: "Ethiopian Investment Commission",
    lastReviewed: "May 2026",
  },
  {
    title: "Tax and Customs Laws Portal",
    category: "Tax & Customs",
    type: "Reference Portal",
    year: "Current",
    summary: "Official tax and customs legal reference portal containing selected proclamations, regulations, directives, and tax service information.",
    url: "https://www.mor.gov.et/",
    source: "Ministry of Revenues",
    lastReviewed: "May 2026",
  },
  {
    title: "Ethiopian Customs Commission Legal Resources",
    category: "Tax & Customs",
    type: "Reference Portal",
    year: "Current",
    summary: "Customs reference portal covering proclamations, regulations, directives, manuals, tariff procedures, rulings, and operational customs resources.",
    url: "https://www.ecc.gov.et/proclamations",
    source: "Ethiopian Customs Commission",
    lastReviewed: "May 2026",
  },
  {
    title: "Communications Service Proclamation No. 1148/2019",
    category: "ICT & Telecom",
    type: "Proclamation",
    year: "2019",
    summary: "Foundational legal reference for Ethiopia’s communications regulatory framework and the mandate of the Ethiopian Communications Authority.",
    url: "https://www.eca.et/",
    source: "Ethiopian Communications Authority",
    lastReviewed: "May 2026",
  },
  {
    title: "Ethiopian Civil Aviation Authority Legislation & Regulations",
    category: "Aviation",
    type: "Reference Portal",
    year: "Current",
    summary: "Aviation regulatory reference for proclamations, rules, standards, advisory circulars, forms, and authority guidance.",
    url: "https://www.ecaa.gov.et/",
    source: "Ethiopian Civil Aviation Authority",
    lastReviewed: "May 2026",
  },
  {
    title: "Ethiopian Intellectual Property Authority Resources",
    category: "Intellectual Property & Technology",
    type: "Reference Portal",
    year: "Current",
    summary: "Reference point for intellectual property protection, administration, registration support, and IP-related public services in Ethiopia.",
    url: "https://eipa.gov.et/",
    source: "Ethiopian Intellectual Property Authority",
    lastReviewed: "May 2026",
  },
  {
    title: "Federal Supreme Court Online Resources",
    category: "Dispute Resolution",
    type: "Institutional Resource",
    year: "Current",
    summary: "Court-facing digital reference for case tracking, announcements, calendar information, and public-facing court resources.",
    url: "https://www.fsc.gov.et/",
    source: "Federal Supreme Court of Ethiopia",
    lastReviewed: "May 2026",
  },
];

export const institutions = [
  {
    name: "Ethiopian Investment Commission",
    category: "Investment",
    summary: "Government institution supporting investment administration, investment information, permits, investor services, and investment-related resources.",
    website: "https://investethiopia.gov.et/",
    notes: "Useful for market-entry, investment licensing, investment laws, publications, and investor-facing processes.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ministry of Revenues",
    category: "Tax & Customs",
    summary: "Public authority providing tax services, tax information, legal references, regulations, proclamations, directives, and revenue administration resources.",
    website: "https://www.mor.gov.et/",
    notes: "Relevant for tax registration, tax administration, compliance, audit preparedness, and tax legal references.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ethiopian Customs Commission",
    category: "Tax & Customs",
    summary: "Institution responsible for customs administration, customs procedures, tariff-related resources, trade facilitation, and customs legal references.",
    website: "https://www.ecc.gov.et/",
    notes: "Relevant for import/export, customs compliance, customs procedures, directives, rulings, and tariff matters.",
    lastReviewed: "May 2026",
  },
  {
    name: "Federal Supreme Court of Ethiopia",
    category: "Courts & Dispute Resolution",
    summary: "Federal-level court institution providing public-facing court information, case tracking, court calendar, announcements, and judicial resources.",
    website: "https://www.fsc.gov.et/",
    notes: "Useful for dispute resolution, litigation orientation, court system information, and public court resources.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ethiopian Communications Authority",
    category: "ICT & Telecom",
    summary: "Communications-sector regulator for telecommunications, postal, courier, licensing, spectrum, consumer protection, and sector regulation.",
    website: "https://www.eca.et/",
    notes: "Relevant for telecom operators, digital platforms, communications services, licensing, type approval, and regulatory compliance.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ethiopian Civil Aviation Authority",
    category: "Aviation",
    summary: "Civil aviation regulator providing aviation laws, regulations, advisory circulars, rules and standards, forms, and aviation-sector requirements.",
    website: "https://www.ecaa.gov.et/",
    notes: "Relevant for aviation transactions, aircraft registration, aviation compliance, operators, and regulatory coordination.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ethiopian Intellectual Property Authority",
    category: "Intellectual Property & Technology",
    summary: "Public authority involved in intellectual property protection, administration, registration support, and IP-related public services.",
    website: "https://eipa.gov.et/",
    notes: "Relevant for trademarks, patents, IP protection, technology transfer, licensing, and intangible asset protection.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ethiopian e-Services Portal",
    category: "Digital Public Services",
    summary: "Government digital service portal offering access points for selected public services from multiple institutions.",
    website: "https://www.eservices.gov.et/",
    notes: "Useful as an orientation point for public online services. Requirements and service availability may vary by institution.",
    lastReviewed: "May 2026",
  },
  {
    name: "Ministry of Justice",
    category: "Legal & Government Affairs",
    summary: "Government institution connected with federal legal resources, laws, institutional references, and public legal information.",
    website: "https://justice.gov.et/",
    notes: "Useful for selected federal laws, institutional references, legal resource orientation, and official public information.",
    lastReviewed: "May 2026",
  },
];

export const insights = [
  {
    slug: "legal-risk-checklist-for-businesses-in-ethiopia",
    title: "A Legal Risk Checklist for Businesses Operating in Ethiopia",
    category: "Corporate & Commercial",
    date: "2026-05-14",
    readingTime: "6 min read",
    summary:
      "A practical overview of legal areas businesses should review when operating, investing, contracting, employing staff, or expanding in Ethiopia.",
    points: [
      "Confirm business registration, licensing, and regulatory requirements before operating.",
      "Review contracts carefully before signing, especially payment, termination, dispute, and liability clauses.",
      "Keep employment documents, workplace policies, and termination processes compliant.",
      "Assess tax, customs, and foreign exchange exposure early in the transaction planning process.",
      "Seek matter-specific legal advice before relying on general information.",
    ],
    body: [
      "Businesses operating in Ethiopia often face legal questions that connect several areas at once: corporate structure, tax, employment, licensing, contracts, foreign exchange, customs, and dispute prevention. A practical legal risk review helps identify issues before they become expensive or disruptive.",
      "The first step is to understand the legal identity and operating permissions of the business. This may include company registration, business licensing, investment permit requirements, sector-specific approvals, and any obligations attached to foreign investment or regulated activities.",
      "Contracts should be reviewed before signature, not after a dispute arises. Payment terms, termination rights, governing law, dispute resolution, confidentiality, liability, force majeure, and delivery obligations should be clear and aligned with the client’s commercial objectives.",
      "Employment risk is another important area. Employers should pay attention to written contracts, workplace rules, staff manuals, disciplinary procedures, termination documentation, collective matters, and compliance with applicable labour requirements.",
      "Tax and customs issues can affect pricing, cash flow, import planning, finance arrangements, and the overall cost of doing business. These matters should be considered early, especially for cross-border transactions, import-heavy businesses, foreign financing, or project-based operations.",
    ],
  },
  {
    slug: "understanding-ethiopian-regulatory-institutions",
    title: "Understanding Ethiopian Regulatory Institutions: A Practical Starting Point",
    category: "Regulatory & Government Affairs",
    date: "2026-05-14",
    readingTime: "5 min read",
    summary:
      "An orientation article for businesses and investors navigating Ethiopian public institutions, regulators, permits, filings, and compliance processes.",
    points: [
      "Different sectors may require different regulators, permits, and institutional communications.",
      "Official requirements and procedures may change over time.",
      "Written legal analysis and document preparation help reduce regulatory misunderstanding.",
      "Institutional communication should be careful, accurate, and well-documented.",
    ],
    body: [
      "Regulatory navigation is a key part of doing business in Ethiopia. Depending on the sector and activity, a client may need to interact with investment, tax, customs, telecom, aviation, intellectual property, labour, business registration, or court-related institutions.",
      "Understanding which institution is responsible for which matter is an important first step. It helps clients avoid wrong filings, incomplete documents, missed deadlines, or unnecessary delays.",
      "Because procedures, forms, fees, and documentary requirements may change, businesses should verify information with the relevant authority and obtain legal advice for matter-specific questions.",
      "A professional legal advisor can support clients by identifying the relevant authority, preparing documents, reviewing legal requirements, assisting communication, and helping the client understand the risk and timing involved.",
    ],
  },
  {
    slug: "employment-documents-every-employer-should-review",
    title: "Employment Documents Every Employer Should Review",
    category: "Employment & Labour",
    date: "2026-05-14",
    readingTime: "5 min read",
    summary:
      "A brief guide to the employment contracts, workplace policies, staff manuals, and records employers should organize before disputes arise.",
    points: [
      "Employment contracts should be clear and consistent with workplace practice.",
      "Staff manuals and work rules help organize expectations and reduce conflict.",
      "Termination and disciplinary steps should be documented carefully.",
      "Collective bargaining or union issues require careful legal handling.",
    ],
    body: [
      "Employment relationships require careful documentation. Clear employment documents help employers communicate expectations, reduce misunderstandings, and respond more effectively when workplace issues arise.",
      "Key documents may include employment contracts, job descriptions, workplace policies, staff manuals, disciplinary records, leave records, and termination documentation. Depending on the organization, collective bargaining agreements or union-related documents may also be relevant.",
      "Employment matters are highly fact-specific. Employers should seek legal advice before taking major steps such as termination, restructuring, disciplinary action, or handling a dispute involving collective rights.",
    ],
  },
];

export const faqs = [
  {
    q: "What type of clients does Metti Law Firm assist?",
    a: "Metti Law Firm assists businesses, investors, institutions, NGOs, and organizations with legal matters involving Ethiopian law, regulation, transactions, employment, tax, customs, disputes, projects, and sector-specific issues.",
    category: "Working with the firm",
  },
  {
    q: "Does contacting the firm create a lawyer-client relationship?",
    a: "No. Sending a message, email, or form submission does not by itself create a lawyer-client relationship. A formal engagement must be agreed before the firm acts on a legal matter.",
    category: "Consultation",
  },
  {
    q: "What information should I provide when contacting the firm?",
    a: "Please provide a brief description of the matter, relevant deadlines, the general type of legal issue, and your preferred contact method. Avoid sending highly sensitive confidential information before a formal engagement is confirmed.",
    category: "Consultation",
  },
  {
    q: "Can the firm assist foreign investors in Ethiopia?",
    a: "Yes. The firm supports local and foreign clients with investment, regulatory, corporate, licensing, contract, employment, tax, customs, and operational legal matters in Ethiopia.",
    category: "Business and investment",
  },
  {
    q: "Does the website provide legal advice?",
    a: "No. The website provides general information only. Specific legal advice should be sought in relation to any particular matter based on its facts and circumstances.",
    category: "Resources disclaimer",
  },
  {
    q: "Can the firm assist with employment and labour matters?",
    a: "Yes. The firm assists with employment contracts, staff manuals, workplace policies, termination matters, labour disputes, collective bargaining, union-related issues, and employment compliance.",
    category: "Legal services",
  },
  {
    q: "Can the firm assist with tax and customs matters?",
    a: "Yes. The firm advises on tax and customs compliance, audit preparedness, customs issues, administrative disputes, tax-related documentation, and appropriate representation in tax and customs matters.",
    category: "Legal services",
  },
  {
    q: "Where is Metti Law Firm located?",
    a: "The firm is located at Bole Road, Genet Limat Building, 4th Floor, Office Suite 007, P.O. Box 40872, Addis Ababa, Ethiopia.",
    category: "Contact",
  },
];
