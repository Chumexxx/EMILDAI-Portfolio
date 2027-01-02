// All portfolio content lives here. Edit this file to update the site.
// Every fact below is taken from the CV.

export const profile = {
  name: 'Chukwuemeka Obasi',
  firstName: 'Chukwuemeka',
  lastName: 'Obasi',
  roles: ['Law Graduate', 'Software Engineer', 'Digital Governance'],
  credentials: 'LL.B',
  location: 'Lagos, Nigeria',
  email: 'obasyemeka@gmail.com',
  github: 'https://github.com/Chumexxx',
  // Paste your LinkedIn profile URL here; the link is hidden while this is empty.
  linkedin: 'https://www.linkedin.com/in/chukwuemekaobasi/',
  cv: '/Chukwuemeka-Obasi-CV.pdf',
  portrait: '/portrait.png',
}

export const stats = [
  { value: 129, suffix: '', label: 'REST endpoints designed for an analytics platform' },
  { value: 70, suffix: '%', label: 'fewer support tickets after shipping a RAG assistant' },
  { value: 40, suffix: '%', label: 'faster data retrieval through schema & index design' },
  { value: 85, suffix: '%', label: 'automated test coverage on a GDPR-aware .NET API' },
  { value: 50, suffix: 'h', label: 'manual reporting saved every week' },
]

export const interests = [
  {
    title: 'Global data protection frameworks',
    body: 'How regimes such as the GDPR and Nigeria’s Data Protection Act translate into concrete obligations inside real systems — and where that translation breaks down.',
  },
  {
    title: 'Digital platform governance',
    body: 'Two-sided marketplaces make rules about verification, payments, disputes and access every day. I build those rules in code and want to understand them in law.',
  },
  {
    title: 'Cross-border data regulation',
    body: 'I have shipped software for teams in Lagos, Berlin and England. Data crossed those borders long before the paperwork did.',
  },
  {
    title: 'Digital & AI sovereignty',
    body: 'Who governs the models, the data and the infrastructure that emerging economies increasingly depend on — and on whose terms.',
  },
]

// "Dual reading": the same principle, read as a legal norm and as engineering practice.
// Code snippets are illustrative sketches of the pattern, not production source.
export const dualReadings = [
  {
    id: 'access',
    tag: 'Access control',
    context: 'FixPro · KYC remediation',
    principle: 'Security of processing',
    citation: 'cf. GDPR Art. 32 · NDPA 2023 s. 39',
    clause:
      'Appropriate technical and organisational measures must ensure a level of security appropriate to the risk — including the ability to ensure the ongoing confidentiality and integrity of processing systems.',
    practice:
      'I identified a vulnerability that let unverified workers reach restricted paid features, then closed it with verified-status access controls, regression tests and an added security-review step.',
    code: `// Gate paid features on verified identity
function requireVerified(req, res, next) {
  if (req.user.kycStatus !== "VERIFIED") {
    audit.warn("ACCESS_DENIED", req.user.id);
    return res.status(403).end();
  }
  next();
}`,
  },
  {
    id: 'audit',
    tag: 'Accountability',
    context: 'FixPro · audit-logging system',
    principle: 'Accountability',
    citation: 'cf. GDPR Art. 5(2) · Art. 30',
    clause:
      'The controller shall be responsible for, and be able to demonstrate compliance with, the principles relating to processing of personal data.',
    practice:
      'I architected the platform’s audit log: severity-classified events, credential sanitisation, searchable and exportable records, and dashboard reporting for administrators.',
    code: `// Every privileged action leaves a sanitised trace
audit.record({
  action: "PAYOUT_REFUNDED",
  severity: "HIGH",
  actor: admin.id,
  meta: sanitize(payload), // strips secrets
});`,
  },
  {
    id: 'minimise',
    tag: 'Least privilege',
    context: 'P+ Measurement · analytics APIs',
    principle: 'Data minimisation by design',
    citation: 'cf. GDPR Art. 5(1)(c) · Art. 25',
    clause:
      'Appropriate measures shall ensure that, by default, only personal data necessary for each specific purpose is processed — and is not made accessible to an indefinite number of persons.',
    practice:
      'I implemented JWT authentication and role-based access control so sensitive analytics data is only visible to the roles whose work requires it.',
    code: `// Roles decide what a caller may see — by default, nothing
router.get("/reports/:id",
  authenticate(),
  authorize(["ANALYST", "ADMIN"]),
  getReport);`,
  },
  {
    id: 'ai',
    tag: 'AI transparency',
    context: 'FixPro · “Laura” RAG assistant',
    principle: 'Transparency of AI interaction',
    citation: 'cf. EU AI Act Art. 50',
    clause:
      'Providers shall ensure that AI systems intended to interact directly with natural persons are designed so that those persons are informed that they are interacting with an AI system.',
    practice:
      'I designed Laura, a retrieval-augmented assistant grounded in a curated knowledge source. It cut support tickets by 70% — and raised the questions about disclosure and grounding that I want to study.',
    code: `// Grounded in retrieved sources — and honest
// about being an AI
const context = await vectors.search(q, { k: 4 });
return llm.answer({
  system: "You are Laura, an AI assistant.",
  context,
  question: q,
});`,
  },
]

export const experience = [
  {
    kind: 'engineering',
    role: 'Founding Engineer',
    org: 'FixPro',
    place: 'Abuja, Nigeria (remote)',
    period: 'Jul 2026 — Present',
    summary:
      'A two-sided marketplace connecting clients with skilled tradespeople: Node.js/TypeScript backend, React web app and two React Native mobile apps.',
    points: [
      'Oversee technical architecture and compliance-related processes, contributing to policies on user verification, payment eligibility, access controls and data handling.',
      'Designed multi-provider payment and payout infrastructure (Paystack, Flutterwave, OlivePay) with automatic failover and admin workflows for disputes and refunds.',
      'Found and remediated a KYC vulnerability; introduced verified-status access controls, regression tests and security-review procedures.',
      'Architected the audit-logging system: severity classification, credential sanitisation, searchable/exportable records, admin reporting.',
      'Applied Nigeria Data Protection Act 2023 requirements: lawful basis, consent, user information, data subject rights, security and breaches.',
      'Built “Laura”, a RAG-powered assistant that reduced support tickets by 70%.',
      'Lead access-control and verification initiatives balancing user protection, fraud prevention and data-protection considerations.',
    ],
    featured: true,
  },
  {
    kind: 'engineering',
    role: 'Backend Engineer',
    org: 'Stashbase',
    place: 'Berlin, Germany (remote)',
    period: 'Feb 2026 — Apr 2026',
    summary: 'AI-powered semantic search and content intelligence.',
    points: [
      'Built a backend using language models, embedding services and vector search.',
      'Implemented image- and document-processing and content-retrieval functionality.',
      'Worked on AI integrations and data-processing workflows — first-hand exposure to the technical realities behind AI-enabled services.',
    ],
    link: 'https://drive.google.com/file/d/1nzldRpJ7kNsouZYYQzSrdtWmpkf-2xWp/view?usp=drive_link',
  },
  {
    kind: 'engineering',
    role: 'Backend Engineer',
    org: 'P+ Measurement Services',
    place: 'Lagos, Nigeria (remote)',
    period: 'Jul 2025 — Jun 2026',
    summary: 'Analytics platform for measurement data.',
    points: [
      'Architected 129 RESTful endpoints with Node.js, Express and PostgreSQL.',
      'Optimised schemas, queries and indexing — 40% faster data retrieval.',
      'Ingestion and aggregation APIs serving 150+ concurrent requests with data integrity intact.',
      'JWT authentication and role-based access to sensitive analytics data.',
      'Reporting features that saved 50 hours of manual work every week.',
    ],
  },
  {
    kind: 'engineering',
    role: '.NET / C# Backend Engineer',
    org: 'Fliq Tech',
    place: 'England, United Kingdom (remote)',
    period: 'Jan 2025 — Jul 2025',
    summary: 'Backend services for a mobile application.',
    points: [
      'Shipped 16 REST endpoints in ASP.NET Core and C#.',
      'Built JWT authentication middleware and contributed to security measures supporting GDPR-related requirements.',
      'EF Core and Dapper optimisation: 30% faster responses, 25% less database load.',
      'Reached 85% test coverage, reducing post-release bugs by 45%.',
    ],
  },
  {
    kind: 'law',
    role: 'Litigation Intern',
    org: 'Olumide Babalola LP',
    place: 'Lagos, Nigeria',
    period: 'Mar 2025',
    summary: 'Litigation support under practising counsel.',
    points: [
      'Drafted and reviewed memoranda, pleadings and motions.',
      'Researched on LexisNexis, Law Pavilion and the Nigerian Weekly Law Reports.',
      'Analysed statutes and case law to support litigation strategy.',
    ],
  },
  {
    kind: 'engineering',
    role: 'Full-stack Software Engineer',
    org: 'Senator Abiru Innovation Lab',
    place: 'Lagos, Nigeria',
    period: 'Jul 2024 — Dec 2024',
    summary: 'MERN-stack training and e-commerce engineering (EQF level 4).',
    points: [
      'Built scalable e-commerce platforms with MongoDB, Express, React and Node.js.',
      'Database design and normalisation, indexing and query optimisation, MVC architecture.',
    ],
    link: 'https://drive.google.com/file/d/1RJKYhurVx-ZKoBiN5RqCsr4aZbYYoBKY/view?usp=drive_link',
  },
  {
    kind: 'research',
    role: 'Campus Ambassador & Market Researcher',
    org: 'Computer Science Academy',
    place: 'Umuahia, Nigeria',
    period: 'May 2023 — Sep 2023',
    summary: 'Research with a pan-African team on novice programmers.',
    points: [
      'Surveyed 150+ undergraduates on technology career aspirations.',
      'Findings shaped three new programmes with 40% higher engagement.',
      'Organised two tech-awareness events, lifting applications by 30%.',
    ],
  },
  {
    kind: 'law',
    role: 'Legal Intern (virtual)',
    org: 'Omaplex Law Firm',
    place: 'Abuja, Nigeria',
    period: 'Aug 2022 — Sep 2022',
    summary: 'Technology, entertainment, sports and international humanitarian law.',
    points: [
      'Structured research assignments and written submissions.',
      'National legal training programme — mooting and court processes.',
    ],
    link: 'https://drive.google.com/file/d/19V1enYi6D9uzUeo7L2B65o7bGrJjz8BN/view?usp=drive_link',
  },
  {
    kind: 'law',
    role: 'Participant, Cybersecurity Virtual Programme',
    org: 'Clifford Chance LLP',
    place: 'Virtual',
    period: 'Aug 2021 — Sep 2021',
    summary: 'Cybersecurity law, data protection and incident response.',
    points: [
      'Researched cybersecurity law, data protection regulation and incident-related obligations.',
      'Examined breaches and their legal, regulatory and organisational implications.',
      'Researched incident-response measures: breach assessment, risk mitigation and regulatory considerations.',
    ],
  },
]

export const education = [
  {
    title: 'Nigerian Bar training (B.L.)',
    org: 'Nigerian Law School',
    place: 'Enugu, Nigeria',
    period: 'Mar 2026 — Nov 2026',
    eqf: 'Result awaited',
    detail:
      'Programme completed; not yet called to the Bar. Property Law Practice, Corporate Law Practice, Civil Litigation, Criminal Litigation, Professional Ethics and Skills.',
  },
  {
    title: 'Bachelor of Laws (LL.B)',
    org: 'Abia State University',
    place: 'Umuahia, Nigeria',
    period: 'Sep 2018 — Sep 2023',
    eqf: 'EQF level 6',
    grade: 'Second Class Honours (Lower Division) · CGPA 3.46 / 5.00 · Fourth year 3.69, final year 3.71 · Dissertation: A',
    detail:
      'Human Rights Law, Conflict of Laws, Constitutional Law, Theories of International Relations, Introduction to Computer Science for Legal Studies, Application of Computer to Legal Studies.',
    thesis:
      'The Reliability of the Applicability of Circumstantial Evidence in Criminal Proceedings in Nigeria: An Appraisal',
    thesisLink: 'https://esmat.ned.gov.ng/ai/esmat/verify-ndn.php?ndn=NDN-PRJ-4754563131788525363',
    note: 'Full undergraduate scholarship, backdated to first year — Alex Otti Foundation',
  },
]

export const honours = [
  {
    year: '2022',
    title: 'United People Global Sustainability Leader',
    org: 'United People Global',
    link: 'https://drive.google.com/file/d/1NrEMsKcf8mRhh1ndXW2AmrhQD0mNaAeO/view?usp=drive_link',
  },
  {
    year: '2021',
    title: 'Commonwealth100 Open-Source Leader',
    org: 'Commonwealth100 Open-Source Leadership Programme',
  },
  {
    year: '2021',
    title: 'Alex Otti Foundation Scholar',
    org: 'Full LL.B scholarship, awarded in 2021 and backdated to first year',
    link: 'https://drive.google.com/file/d/1E7rk0U7uRNEL4dm62D_XtPP0C71NYM6H/view?usp=drive_link',
  },
  {
    year: '2020',
    title: 'Best Graduating Student — student-run Bar Council Examination (94%)',
    org: 'Faculty of Law, Abia State University; not the national Bar examination',
  },
]

export const civic = [
  {
    role: 'Deputy Head, Street Law Department',
    org: 'Abia State University Law Clinic',
    period: '2023 — 2024',
    body: 'Co-organised street-law campaigns in two Umuahia markets on political participation, freedom of association and expression, and two town halls on protecting civic space with 50+ community leaders, journalists, bloggers and podcasters.',
  },
  {
    role: 'Volunteer',
    org: 'CHES Empowerment Foundation',
    period: '2020 — Present',
    body: 'Supporting indigent families, widows and orphans, with a focus on keeping vulnerable children in school.',
    link: 'https://drive.google.com/drive/folders/1lql7959WU5Swm-oNeIvUqhP02QRjNNQR?usp=drive_link',
  },
  {
    role: 'Academic Peer Tutor',
    org: 'Faculty of Law, Abia State University',
    period: '2019 — 2023',
    body: 'Tutorials for peers and junior students on legal concepts and problem questions.',
  },
]

export const skills = [
  {
    group: 'Law & Regulation',
    items: ['Legal research', 'Case analysis', 'Legal drafting', 'Advocacy', 'Law of evidence', 'Data protection', 'Cybersecurity incident law'],
  },
  {
    group: 'Engineering',
    items: ['TypeScript', 'JavaScript', 'Node.js / Express', 'React & React Native', 'ASP.NET Core / C#', 'Database design', 'PostgreSQL · MySQL · MongoDB', 'REST API design'],
  },
  {
    group: 'Security & Governance',
    items: ['Authentication & authorisation', 'Role-based access control', 'KYC & verification flows', 'Audit logging', 'Payments & third-party integrations'],
  },
  {
    group: 'AI Systems',
    items: ['Retrieval-Augmented Generation', 'LLM integration', 'Semantic & vector search', 'Embeddings', 'AI chatbots'],
  },
]
