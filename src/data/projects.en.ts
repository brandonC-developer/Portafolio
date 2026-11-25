import type { ProjectSlug, ProjectText } from './projects';

/**
 * English texts of every project. A missing slug or field is a type error.
 * Agent, skill and file names are real names and stay untranslated.
 */
export const PROJECTS_EN: Record<ProjectSlug, ProjectText> = {
  'facturacion-electronica-cr': {
    title: "Costa Rica e-invoicing",
    summary:
      "Electronic invoicing system for Costa Rica's tax authority (Hacienda, v4.4): it builds the XML, validates it against the official schemas, signs it (XAdES-EPES) and sends it with safe retries, without duplicating or skipping sequence numbers.",
    categories: ["invoicing", "backend", "compliance", "quality"],
    technologies: ["Node 24", "TypeScript", "PostgreSQL 18", "Docker", "Vitest", "Stryker", "dependency-cruiser"],
    problem:
      "Costa Rica's tax authority (Hacienda) requires electronic receipts with an exact structure (v4.4), signature and submission protocol. This project builds its own invoicing system for a single issuer, as a portfolio project.",
    solution:
      "A modular monolith in Node and TypeScript that builds the invoice and receipt XML, signs it with XAdES-EPES, sends it through a Hacienda client and keeps a transactional sequence number in PostgreSQL. It has an immutable archive of signed documents and a queue with retries and idempotency.",
    keyDecisions: [
      "Modular monolith, with module boundaries verifiable by a tool.",
      "Decimal arithmetic for money and a transactional sequence number in the database.",
      "Signing in an isolated module, and an idempotent queue for submissions.",
      "Every decision is recorded as an architecture decision record (ADR); there are 29.",
    ],
    verification: {
      tested: [
        "Tested: the generated XML conforms to the official XSD schemas (2024 and 2026 revisions), according to an XSD validator.",
        "Tested locally: an independent verifier validates the signature. That is not acceptance by Hacienda.",
        "Tested against a simulator: the client authenticates, submits and queries, but we wrote the simulator ourselves and it rests on 14 documented assumptions.",
      ],
      notTested: [
        "Not tested: the project has never sent a receipt to Hacienda, neither to the test environment nor to production. Acceptance of the signature and receipts by Hacienda is not proven.",
      ],
    },
    statusAndNextSteps:
      "In development. Done: domain, invoice and receipt XML, signing, client with simulator, transactional sequence number, immutable archive, queue and status queries. The first real submission is blocked: Hacienda only issues test credentials after registration in the national taxpayer registry (RUT), which does not exist yet.",
    disclaimer: "None of this is legal or tax advice.",
    metrics: [
      { label: "STANDARD", value: "Hacienda v4.4" },
      { label: "SIGNATURE", value: "XAdES-EPES" },
      { label: "DECISIONS", value: "29 ADRs documented" },
      { label: "DATA", value: "PostgreSQL 18" },
    ],
    cover: {
      alt: "Dependency graph of the nine modules of the invoicing system, generated with dependency-cruiser: cola uses persistencia, hacienda, xml and dominio; archivo uses persistencia; entradas uses config; firma, hacienda, persistencia and xml depend on dominio; zero boundary violations.",
      caption: "Generated from the current code with dependency-cruiser on November 25, 2026.",
    },
    gallery: [
      {
        alt: "Dependency graph of the nine modules of the invoicing system, generated with dependency-cruiser: cola uses persistencia, hacienda, xml and dominio; archivo uses persistencia; entradas uses config; firma, hacienda, persistencia and xml depend on dominio; zero boundary violations.",
        caption: "Generated from the current code with dependency-cruiser on November 25, 2026.",
      },
    ],
    methodology: {
      approach:
        "Spec-driven development with independent review: requirements and ADRs first, a plan split into small tasks that agents execute tests-first (TDD), and a separate reviewer that decides whether each task is done.",
      myRole:
        "I defined the requirements and the agents' rules, decided every ADR based on the evidence they presented, and only accepted tasks with a commit and green CI.",
      steps: [
        { name: "Research with sources", detail: "an agent researches four levels of sources (Hacienda's regulations, official documentation, experts and open-source projects) and records whether it actually read each one." },
        { name: "Decide", detail: "every decision becomes an ADR (29 in total) that I approve." },
        { name: "Plan", detail: "an implementation plan split into tasks, with files, interfaces and tests defined." },
        { name: "Build", detail: "the agents execute task by task, with the test written before the code." },
        { name: "Verify", detail: "a read-only reviewer agent runs CI and gives a verdict (READY, READY WITH NOTES or NOT READY) before the commit." },
      ],
      agents: [
        { name: "investigador-con-fuentes", kind: "agente", role: "Researches and returns options with sources it has read; it cannot edit files." },
        { name: "revisor-de-tarea", kind: "agente", role: "Independently reviews whether a task is done; read-only." },
        { name: "gestor-roadmap", kind: "agente", role: "Updates progress; a task becomes \"Done\" only with a commit and CI." },
        { name: "recomendar-con-fuentes", kind: "skill", role: "Requires every recommendation to be backed by sources and decided with me one at a time." },
      ],
      guardrails: [
        "No agent gives legal or tax advice: it points out what to ask Hacienda or an accountant.",
        "Inventing URLs, figures or authors is forbidden; facts are kept apart from assumptions.",
        "Synthetic data only: CI fails if a real national ID number appears.",
        "An agent cannot contradict an ADR: if it conflicts with the plan, it flags it to me.",
      ],
      evidence: [
        "Blocking CI: types, lint, module boundaries (dependency-cruiser), synthetic data and a 90% minimum coverage on the domain.",
        "Mutation testing (Stryker): 97.8% on the XML module.",
        "Golden XML corpus validated against the official XSD schemas.",
        "29 ADRs, each with status, date and who decided.",
      ],
    },
  },

  'app-apart': {
    title: "Rental management system",
    summary:
      "Rental management in two parts: an Android app that works offline (done, 171 automated tests) and a web version in Django and PostgreSQL, which is the next phase.",
    categories: ["rentals", "mobile", "android", "offline", "web"],
    technologies: ["Kotlin", "Jetpack Compose", "Cloudflare Workers", "Django", "PostgreSQL"],
    problem:
      "A landlord needs to keep track of properties, tenants and rent collection with timely reminders, without depending on the Internet or exposing sensitive data in the cloud.",
    solution:
      "Part 1, Android app (done): a native app with a local database (Room/SQLite) that calculates each month's payments and sends reminders 3, 2, 1 and 0 days before each one. It includes a weekly summary, a calendar, direct contact via WhatsApp or phone call, and a JSON backup. An optional Spanish voice assistant answers spoken questions; any change it proposes needs on-screen confirmation. Part 2, web version (in development): Django and PostgreSQL, with an exclusion constraint that prevents overlapping leases at the database level, roles that prevent deleting the history, and a text and voice chat to manage users and reminders.",
    keyDecisions: [
      "Native Android in Kotlin (Android 13+), with Jetpack Compose and Material 3.",
      "All data lives only on the phone: Android's automatic backup is disabled and the backup is a versioned JSON file controlled by the user.",
      "Reminders use exact alarms that reschedule themselves after a reboot or a permission change.",
      "The voice assistant goes through our own proxy on Cloudflare Workers, so the AI API key never ships inside the app.",
      "The web version (in development) is designed to delegate critical rules to PostgreSQL (exclusion constraint and roles), so no application bug can bypass them.",
      "Agent-driven working method documented in 6 phases.",
    ],
    verification: {
      tested: [
        "Tested on a real phone (Android 13): reminders reschedule themselves after a reboot, in airplane mode and with the system's most aggressive battery saver; the JSON backup works.",
        "171 automated tests passing (Nov 22, 2026): 106 unit tests and 65 run on the phone, with 0 static-analysis (Lint) errors. Another 4 are skipped on purpose; 2 of them need an API key.",
        "Voice proxy verified in production: it rejects unauthorized or oversized requests and answers valid ones with Gemini 3.1 Flash-Lite. The signed build was audited: it asks for only 5 permissions and contains no keys.",
      ],
      notTested: [
        "Pending: the final quality review before installing the signed build on the owner's phone, and six manual test cases for the voice assistant and recent changes.",
        "Web version: in development; it has no automated tests published in this portfolio yet.",
      ],
    },
    statusAndNextSteps:
      "Android app: core features and voice assistant done and verified; the final review before installing the signed build is pending. Web version (Django and PostgreSQL): in development, following the 6-phase method.",
    metrics: [
      { label: "TESTS", value: "171 automated" },
      { label: "CONNECTIVITY", value: "Works offline" },
      { label: "REMINDERS", value: "3, 2, 1 and 0 days before" },
      { label: "PARTS", value: "Android + web" },
    ],
    cover: {
      alt: "Week screen of the Android app in airplane mode: payments from November 23 to 29, Apartment 1 for 225,000 colones on Wednesday the 25th, Apartment 2 for 210,000 colones on Friday the 27th, and a total of 435,000 colones.",
      caption: "This week's payments, offline (airplane mode). Sample data.",
    },
    gallery: [
      {
        alt: "Week screen of the Android app in airplane mode: payments from November 23 to 29, Apartment 1 for 225,000 colones on Wednesday the 25th, Apartment 2 for 210,000 colones on Friday the 27th, and a total of 435,000 colones.",
        caption: "This week's payments, offline (airplane mode). Sample data.",
      },
      {
        alt: "Calendar screen of the Android app: November 2026 with payment days 25, 27 and 30 highlighted and the details of the selected day's payment.",
        caption: "Calendar with payment days highlighted. Sample data.",
      },
    ],
    methodology: {
      approach:
        "A six-phase, standards-based method (requirements ISO/IEC/IEEE 29148, architecture 42010, testing 29119), applied as reviewable versions rather than a waterfall. The agents work with a hierarchy of sources and cannot approve anything.",
      myRole:
        "I designed the six phases and checked with sources whether the sequence was sound. I answered the requirements questions, authorized each delivery (on the web, only E0 to E2 so far) and validated the app on a real phone.",
      steps: [
        { name: "Requirements (SRS v1.16)", detail: "each requirement has an ID (RF, RN, RNF, CA) and its origin: question, answer and decision." },
        { name: "Architecture (SAD v0.15) and technical design", detail: "with ADRs and the critical rules moved into PostgreSQL." },
        { name: "Test strategy", detail: "derived from the acceptance criteria, before implementation." },
        { name: "Implementation in authorized deliveries", detail: "the Android app is done; the web version, with deliveries E0 to E2, is still in development." },
        { name: "Change control", detail: "every update has its CAMBIOS.md with reason, evidence and approval (151 recorded)." },
      ],
      agents: [
        { name: "AGENTS.md (Android app) and CLAUDE.md (web)", kind: "regla", role: "The rules for any agent, with a hierarchy of authority: the owner's instruction, then approved documents, then drafts." },
        { name: "recomendacion-buenas-practicas", kind: "skill", role: "Recommendations backed by validated sources, asking the questions one at a time." },
        { name: "tech-fit-assessment", kind: "skill", role: "Assesses whether a technology fits (cost, license, size, battery, tests) before adopting it." },
        { name: "actualizar-roadmap", kind: "skill", role: "Keeps progress in sync with the evidence." },
      ],
      guardrails: [
        "Web: no document counts as approved without an owner, a date and formal acceptance.",
        "Android: every statement is labeled as verified fact, recommendation, approved decision, pending decision, assumption or unknown.",
        "Android: if an instruction contradicts an approved document, the agent says so and proposes a formal change (CHG or ADR).",
        "Web: a superseded version is never edited; a new version is created.",
      ],
      evidence: [
        "Android app: 171 automated tests and real-phone testing after a reboot, in airplane mode and with battery saver.",
        "Voice proxy and signed build audited: 5 permissions and no keys inside the app.",
        "Web: a verificar_coherencia script checks IDs and links across documents.",
      ],
    },
  },

  'app-scan': {
    title: "App Scan",
    summary: "Document scanner for Android: cropping, perspective correction, on-device OCR and export to DOCX, PDF and Markdown.",
    categories: ["scanner", "mobile", "android", "ocr"],
    technologies: ["Kotlin", "Android", "Tesseract"],
    problem:
      "Turn a photo of a document into a clean scan and an editable file (DOCX, PDF or Markdown), without sending the document to any server.",
    solution:
      "A native Android app that captures with the camera, crops and corrects perspective with OpenCV, flattens the page with UVDoc and recognizes the text on the phone itself with Tesseract. The release APK only asks for the camera permission and does not request Internet access.",
    keyDecisions: [
      "Android only, in native Kotlin; free, on-device OCR.",
      "Layered architecture with ports and adapters, so the OCR engine can be swapped without touching the rest.",
      "DOCX and PDF produced by our own code, without external libraries, in the priority order the user asked for (DOCX, PDF and optional Markdown).",
      "Users are asked to adjust the text region, because in the first tests (emulator, 5 photos) the character error rate was 11% to 26% on tilted pages.",
    ],
    verification: {
      tested: [
        "Measured on a single Android 13 phone, in a single run, with 25 test photos and the text region detected automatically: 6.4 s per page on average (9.1 s at most) and a 13.0% mean character error rate (CER); 13 of the 25 photos came in at 5% or less.",
        "New photos from November 9, 2026 (taken with the system camera, from a single book, with reference texts transcribed by an AI agent): 0.24% to 1.62% error on 4 photos of a dense page, and 5.27% on one photo from a second batch.",
        "Fixes from Nov 9, 2026: page-rotation detection improved (one problem photo dropped from 85% to 4.4% error), a step that cut text at the corners was removed, and coverage measured on the phone reached 62% (it was 13% in local tests).",
      ],
      notTested: [
        "Not measured: the error rate with the user-adjusted region in the full flow, and behavior in airplane mode. It was not tested on other devices either.",
      ],
      notes: ["The technology choice is documented (ADR-0001) and awaits formal approval."],
    },
    statusAndNextSteps:
      "Prototype built and partly tested (the first four stages of the plan). Still pending: validation with new photos taken in the app, closing the requirements and formal approval.",
    metrics: [
      { label: "OCR", value: "100% on the phone" },
      { label: "PERMISSIONS", value: "Camera only" },
      { label: "SPEED", value: "6.4 s / page" },
      { label: "EXPORTS", value: "DOCX · PDF · MD" },
    ],
    cover: {
      alt: "Photo of a printed sheet, a sample meeting minutes document, on a wooden desk: the sheet is tilted, seen in perspective and the paper is slightly curved.",
      caption: "Before: the photo as it reaches the app.",
    },
    coverAfter: {
      alt: "The same minutes after processing in the app: page cropped, straightened and flattened, with the title, the agreements and the follow-up table readable.",
      caption: "After: page cropped, straightened and flattened on the phone.",
    },
    gallery: [
      {
        alt: "Photo of a printed sheet, a sample meeting minutes document, on a wooden desk: the sheet is tilted, seen in perspective and the paper is slightly curved.",
        caption: "Before: the photo as it reaches the app.",
      },
      {
        alt: "The same minutes after processing in the app: page cropped, straightened and flattened, with the title, the agreements and the follow-up table readable.",
        caption: "After: page cropped, straightened and flattened on the phone.",
      },
    ],
    clipCaption:
      "From photo to text: pick the photo, adjust the corners, flatten the page and recognize the text, all on the phone and offline.",
    methodology: {
      approach:
        "Lightweight governance for agents: requirements and ADRs that only the owner can approve (all still proposed today), technologies assessed before building, and the rule of never claiming something works without showing the evidence.",
      myRole:
        "I set the priorities (DOCX, then PDF and optional Markdown), chose native Android in Kotlin over Flutter, and measured the time per page on my phone (about 6 s). The OCR error references were transcribed by an agent and I have not reviewed them yet.",
      steps: [
        { name: "Requirements and ADRs with status", detail: "only what appears in APROBACIONES.md counts as approved, and only I edit it; everything is still proposed today." },
        { name: "Assess technologies", detail: "Tesseract versus PaddleOCR was assessed with tech-fit-assessment (price, license, size, battery and test plan); OpenCV and UVDoc were adopted by measuring the full prototype." },
        { name: "Build by milestones", detail: "from M1 to M4, with a ports-and-adapters architecture." },
        { name: "Measure", detail: "character error rate (CER) and time per page on a real phone, with results published even when they are not good." },
      ],
      agents: [
        { name: "AGENTS.md", kind: "regla", role: "Hierarchy of sources; if two sources conflict, the agent does not choose and asks me to decide." },
        { name: "tech-fit-assessment", kind: "skill", role: "The decision sheet for each technology." },
      ],
      guardrails: [
        "Choosing an unapproved technology or contradicting an approved ADR is forbidden.",
        "Verify before claiming: build, pass the tests and show the evidence.",
        "Documentation changes are presented as a reviewable diff, never as approved.",
      ],
      evidence: [
        "25 photos measured on a phone: 6.4 s per page and a 13.0% mean CER, with references transcribed by an agent and not yet reviewed.",
        "Test coverage: 13% at the start of the quality plan; 62% measured on the phone with 3 instrumented tests.",
        "The APK only asks for the camera permission.",
      ],
    },
  },

  'portafolio-3d': {
    title: "Bilingual portfolio illustrated in 3D",
    summary:
      "A static portfolio in Spanish and English whose home page is a workstation modeled in Blender, with objects that lead to each section. Built with Astro 7 and protected by 9 quality gates.",
    categories: ["web", "3d", "bilingual", "quality"],
    technologies: ["Astro 7", "TypeScript", "Blender", "React", "Three.js", "Vitest", "Playwright"],
    problem:
      "An ordinary portfolio does not stand out, and a very visual one tends to be slow, hard to access or hard to maintain. It needed a memorable home page that stayed fast, accessible and bilingual.",
    solution:
      "A static site in Astro 7 with Spanish and English routes and typed content. The home page is a workstation modeled in Blender with interactive objects that lead to each section. A Service Worker caches the assets, and continuous integration blocks deployment if one of its quality gates fails (the Lighthouse gate for the 3D scene runs locally).",
    keyDecisions: [
      "The URL is the source of truth for page state (ADR-0003).",
      "Typed content with explicit approval: deployment fails if any text is left unapproved (ADR-0005).",
      "3D assets with strict size budgets and local caching (ADR-0006, with desktop budgets updated in ADR-0009).",
      "The workstation only shows from 1024 px up; below that, the content is presented simply (ADR-0008).",
    ],
    verification: {
      tested: [
        "Run on November 25, 2026: astro check with no errors or warnings across 227 files.",
        "Run on November 25, 2026: 538 unit tests in 49 files passing, with 99.57% line coverage on the logic (src/lib and src/i18n, the scope the project measures).",
      ],
      notTested: [
        "Not run for this page: Playwright end-to-end tests, the axe accessibility audit and Lighthouse.",
        "The real-time 3D scene (stage 2 of the roadmap) is in development and still needs measuring on real devices.",
        "The site's text still awaits final approval before the first release.",
      ],
    },
    statusAndNextSteps:
      "Stage 1 implemented (bilingual static archive with an interactive home page, Service Worker and continuous integration); its last roadmap task is still pending: the final text review and the first release. Stage 2 brings the workstation to real-time 3D in the browser.",
    metrics: [
      { label: "TESTS", value: "538 unit" },
      { label: "COVERAGE", value: "99.57% on the logic" },
      { label: "LANGUAGES", value: "Spanish · English" },
      { label: "GATES", value: "9 quality gates" },
    ],
    cover: {
      alt: "Portfolio home page: a workstation modeled in Blender, with a valve console and monitors, a typewriter, a chest, a book, a compass and a projector on the desk.",
      caption: "Home page in the browser, from the local build.",
    },
    gallery: [
      {
        alt: "Portfolio home page: a workstation modeled in Blender, with a valve console and monitors, a typewriter, a chest, a book, a compass and a projector on the desk.",
        caption: "Home page in the browser, from the local build. Each object on the desk opens a section.",
      },
    ],
    methodology: {
      approach:
        "Strict agent rules in a single AGENTS.md: agents propose and the owner decides. No agent makes commits, every task ends at an owner checkpoint, and no technical fact is used without a verified source.",
      myRole:
        "I approved the design and every 3D object one by one, I approve every text before it is published, and I make the commits myself.",
      steps: [
        { name: "Approved design", detail: "a specification with the valid content, the architecture and the size budgets." },
        { name: "Research with sources", detail: "each version or API is recorded with its URL and validation level (official documentation, checked on the machine, or secondary source)." },
        { name: "Build task by task", detail: "from the roadmap, split into web, Blender and owner actions, tests-first (TDD) where there is logic." },
        { name: "Model in Blender", detail: "the agents work in Blender through MCP and each object is approved before it is used." },
        { name: "Verify", detail: "the verify command runs the quality gates before every checkpoint." },
      ],
      agents: [
        { name: "AGENTS.md", kind: "regla", role: "The single source of rules for any agent; it overrides any skill or default behavior." },
        { name: "approved: false", kind: "regla", role: "All new text starts unapproved; deployment fails if any remains." },
        { name: "verify", kind: "regla", role: "Runs the local quality gates in order before every checkpoint; if one fails, the task is not delivered." },
      ],
      guardrails: [
        "No agent makes commits or creates branches; push and PRs only with the owner's permission each time.",
        "No invented figures, skills, dates or results.",
        "Never claim something works without running the command and seeing the output.",
        "Only free (CC0) 3D assets or assets created in the project, recorded in CREDITS.md.",
      ],
      evidence: [
        "538 unit tests and 99.57% line coverage on src/lib and src/i18n (run on November 25, 2026).",
        "9 quality gates defined in the repository, including accessibility with axe (WCAG 2.2 AA) and Lighthouse.",
        "11 ADRs and 5 research notes with recorded sources.",
      ],
    },
  },

  'sicop-it': {
    title: "SICOP IT",
    summary:
      "A free web platform to discover Costa Rican public tenders, with AI-generated summaries. In research: data source verified, no code yet.",
    categories: ["public procurement", "web", "ai", "documentation"],
    technologies: ["Static web", "AI (to be decided)"],
    problem:
      "Public procurement information in SICOP, Costa Rica's procurement system, is extensive and technical. Entrepreneurs, micro-businesses and freelancers struggle to find relevant tenders and to understand what an institution is buying, its requirements and its deadlines.",
    solution:
      "A free web platform that uses public procurement data and AI-generated summaries to discover and understand opportunities, with a link to the original tender. It does not aim to replace SICOP or to manage bids.",
    keyDecisions: [
      "The first version is an MVP: a simple, low-cost static web application with periodic data ingestion.",
      "Left out of that version: authentication, a complex admin panel, payments, bid submission, supplier management and a native mobile app.",
      "Every technical decision is documented as an ADR, with alternatives and sources, before it is implemented. The first one (how to orchestrate ingestion: GitHub Actions or other options) is proposed and undecided.",
    ],
    verification: {
      tested: [
        "Verified: SICOP confirmed in writing (November 2, 2026) that it offers no API or external access to its database. The viable route is the monthly public files of the Public Procurement Observatory, downloadable without an account.",
        "Analyzed with real data: the October 2026 file (25 CSV files, 549 MB) describes 3,625 procedures with institution, dates, status (12 different statuses) and estimated amount.",
        "Compared: the pricing and privacy of three AI providers, and seven similar open-source projects. None fits a static architecture completely; their extraction schema is reused.",
      ],
      notTested: [
        "Unresolved: the license and terms of use of the Observatory's data are not published; the formal inquiry is drafted and not yet sent.",
        "Not possible today: a summary based on the full tender notice, because those documents are not in the public files.",
        "There is no code yet.",
      ],
    },
    statusAndNextSteps:
      "Research phase. Next: the inquiry about the data license, a quality test of Spanish summaries with real tenders, the requirements and the technical architecture.",
    metrics: [
      { label: "REAL DATA", value: "3,625 procedures" },
      { label: "SOURCE", value: "Verified open data" },
      { label: "VOLUME", value: "25 CSV / 549 MB" },
      { label: "PHASE", value: "Research" },
    ],
    cover: {
      alt: "Bar chart: 3,625 SICOP procedures from October 2026 by status; the three most frequent are Under evaluation (1,266), Receiving bids (807) and Contract (710), and the other 9 statuses add up to 842.",
      caption: "Data from the Public Procurement Observatory's October 2026 file; my own analysis.",
    },
    gallery: [
      {
        alt: "Bar chart: 3,625 SICOP procedures from October 2026 by status; the three most frequent are Under evaluation (1,266), Receiving bids (807) and Contract (710), and the other 9 statuses add up to 842.",
        caption: "Data from the Public Procurement Observatory's October 2026 file; my own analysis.",
      },
    ],
    methodology: {
      transparency:
        "There is no code yet: the agents research and review documents under my rules, and I make every decision.",
      approach:
        "Research before code: no assumption about external sources without an official citation, and every technical decision documented as an ADR before it is implemented.",
      myRole:
        "I framed the problem and the questions, asked SICOP for written confirmation, and I decide every ADR.",
      steps: [
        { name: "Verify the source at its origin", detail: "SICOP confirmed in writing that it offers no API." },
        { name: "Analyze real data", detail: "25 CSV files and 3,625 procedures." },
        { name: "Compare options", detail: "three AI providers and seven open-source projects, before proposing an architecture." },
      ],
      agents: [
        { name: "investigador-fuentes", kind: "agente", role: "Researches with official documentation and cites the URL." },
        { name: "revisor-de-docs", kind: "agente", role: "Looks for contradictions, unsourced claims and invented information; it does not edit." },
        { name: "sin-suposiciones", kind: "regla", role: "Forbids claiming that an API or a permission exists without an official source." },
      ],
      guardrails: [
        "Do not claim that a SICOP API, integration or scraping permission exists without a cited official source.",
        "Every technical decision is documented as an ADR before it is implemented.",
      ],
      evidence: [
        "Written confirmation from SICOP (November 2, 2026).",
        "Analysis of the October 2026 file with real data.",
      ],
    },
  },
};
