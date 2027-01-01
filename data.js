/* ============================================================
   data.js — the only file you need to edit.
   Everything on the site is rendered from this object.
   Reload the page after saving. No build step.
   ============================================================ */

const CV = {

  /* ---------- 1. WHO ---------- */
  profile: {
    name:      "Yeong Wai Son",
    shortName: "Wai Son",
    role:      "Finance Transformation & Analytics Leader",
    location:  "Kuala Lumpur, Malaysia",
    email:     "waisonyeong@gmail.com",
    phone:     "+60 12 369 2924",
    available: "Open to Work · Available for consulting",
    photo:     "img/profile.jpg",
    summary:
      "Strategic finance transformation leader and Microsoft-certified solution architect with 15+ years " +
      "driving global digital evolution inside Fortune 50 energy businesses. I bridge complex financial " +
      "operations and modern data technology — automating workflows, optimising capital, and building " +
      "data-driven cultures that outlast the project.",
    languages: ["English", "Bahasa Malaysia", "Mandarin", "Cantonese"],
    education: {
      degree: "Bachelor's Degree in Accounting with Finance",
      school: "University of Abertay Dundee",
      year:   "2007",
      extra:  "Professional Certificate in Credit Management — FCIB, 2015"
    }
  },

  /* ---------- 2. THE NUMBERS ---------- */
  stats: [
    { value: 30000, suffix: "+", label: "Hours of documented CI savings", note: "Verified annual efficiency delivered" },
    { value: 5,     prefix: "USD ", suffix: "M", label: "Monthly working capital gain", note: "Risk-based order blocking system" },
    { value: 50,    suffix: "+", label: "Analysts mentored", note: "Citizen Developer programme" },
    { value: 15,    suffix: "+", label: "Years across finance & digital", note: "Shell · Air Products" },
    { value: 5,     suffix: "",  label: "Microsoft certifications", note: "All independently verifiable" }
  ],

  /* ---------- 3. THE CAREER ARC ----------
     logos:  files in img/ shown on the chapter plate
     scope:  the one-line "how big was this" readout
     Edit start/end as decimal years (2018.2 = March 2018)     */
  timeline: {
    intro: {
      kicker: "The Arc",
      title:  "Fifteen years climbing one ladder. Then stepping off it.",
      standfirst:
        "Most finance careers move in one direction — bigger team, bigger budget, same discipline. " +
        "Mine did that for eleven years, and then deliberately stopped."
    },
    acts: [
      {
        id: "a1",
        act: "Act I", numeral: "I",
        period: "2008 — 2011",
        title: "Foundation",
        heading: "Learning the ledger before automating it",
        body:
          "Tax computations, then property accounts, then Shell's shared service centre. The work was " +
          "reconciliations, aged items and month-end closes — the unglamorous mechanics that later made it " +
          "obvious which processes were worth automating and which were worth deleting.",
        highlight: "Promotional transfer to Credit Analyst",
        scope: "Individual contributor · Kuala Lumpur",
        logos: [{src:"img/logo-shell.svg", alt:"Shell"}],
        orgNote: "Chiang & Chiang · Lion Group · Shell Business Service Centre",
        roles: [
          { title: "Tax Assistant",     org: "Chiang & Chiang Tax Services", start: 2008.0,  end: 2008.4,  team: 0, track: "finance" },
          { title: "Account Assistant", org: "Lion Group (Property)",        start: 2008.4,  end: 2009.3,  team: 0, track: "finance" },
          { title: "Account Associate", org: "Shell Business Service Centre",start: 2009.45, end: 2010.75, team: 0, track: "finance" },
          { title: "Credit Analyst",    org: "Shell Business Service Centre",start: 2010.75, end: 2011.2,  team: 0, track: "finance" }
        ]
      },
      {
        id: "a2",
        act: "Act II", numeral: "II",
        period: "2011 — 2013",
        title: "First command",
        heading: "Eight people, and a country to migrate",
        body:
          "First management role: the China credit book. Led the GSAP migration for China with minimal " +
          "business disruption, and drove automation of the cash application process — matching incoming " +
          "customer payments against open receivables — from effectively nothing to roughly 60% auto-matched " +
          "within a year. It was the first time the pattern showed up of fixing the system rather than " +
          "working harder inside it.",
        highlight: "Cash application automation: ~0% → ~60% auto-match in twelve months",
        scope: "8 people · China credit book",
        logos: [{src:"img/logo-shell.svg", alt:"Shell"}],
        orgNote: "Shell Business Service Centre",
        roles: [
          { title: "Team Manager, Credit Management (China)", org: "Shell Business Service Centre", start: 2011.2, end: 2013.3, team: 8, track: "finance" }
        ]
      },
      {
        id: "a3",
        act: "Act III", numeral: "III",
        period: "2013 — 2018",
        title: "Wider command",
        heading: "From one country to a region",
        body:
          "The Malaysia book roughly doubled the team. Then the significant step: at Shell the remit had been " +
          "a single country, but the move to Air Products came with regional Asia accountability — a portfolio " +
          "of markets, each with its own credit culture, legal recovery route and payment behaviour. Two builds " +
          "mattered there: a risk-based order blocking system that moved working capital materially, and an " +
          "automated global bad debt reserve solution that closed a live control gap.",
        highlight: "Country-level at Shell → regional Asia ownership at Air Products",
        scope: "15 people, then regional Asia portfolio",
        logos: [{src:"img/logo-shell.svg", alt:"Shell"}, {src:"img/logo-airproducts.png", alt:"Air Products"}],
        orgNote: "Shell Business Service Centre → Air Products",
        roles: [
          { title: "Team Manager, Credit Management (Malaysia)", org: "Shell Business Service Centre", start: 2013.3, end: 2014.6, team: 15, track: "finance" },
          { title: "Credit Manager — Regional Asia",             org: "Air Products",                 start: 2014.7, end: 2018.15, team: null, track: "finance" }
        ]
      },
      {
        id: "a4",
        act: "Act IV", numeral: "IV",
        period: "2018 — 2019",
        title: "Regional scale",
        heading: "Thirty people, three countries",
        body:
          "Back to Shell with accountability for credit performance across China, Hong Kong and Thailand. " +
          "The largest team of the finance career — and the point where blending financial analysis with " +
          "data modelling stopped being a side interest and became how the risk frameworks actually worked.",
        highlight: "Largest finance team led — 30 across 3 countries",
        scope: "30 people · China, Hong Kong, Thailand",
        logos: [{src:"img/logo-shell.svg", alt:"Shell"}],
        orgNote: "Shell",
        roles: [
          { title: "Senior Credit Manager", org: "Shell", start: 2018.2, end: 2019.99, team: 30, track: "finance" }
        ]
      },
      {
        id: "a5",
        act: "Act V", numeral: "V",
        period: "2020 — 2022",
        title: "The pivot",
        heading: "Giving up a thirty-person org to go and build",
        body:
          "This is the decision the rest of the CV hangs on. Left the credit management ladder — the safe, " +
          "legible, upward one — to run the Global Data & Digital programme for the Credit function. " +
          "Azure SQL and Power Platform replaced manual bottlenecks, delivering over 30,000 documented hours " +
          "of CI savings. Then scaled a Citizen Developer programme that put those tools in 50+ analysts' hands, " +
          "so the capability outlived the programme.",
        highlight: "30,000+ hours saved · 50+ analysts upskilled",
        scope: "Global programme · scope, not headcount",
        pivot: true,
        logos: [{src:"img/logo-shell.svg", alt:"Shell"}, {src:"img/logo-powerplatform.png", alt:"Power Platform"}],
        orgNote: "Shell · Global Data & Digital",
        roles: [
          { title: "Digital Operations Program Manager", org: "Shell", start: 2020.0, end: 2022.9, team: null, track: "digital" }
        ]
      },
      {
        id: "a6",
        act: "Act VI", numeral: "VI",
        period: "2022 — 2026",
        title: "Product",
        heading: "From programme to portfolio",
        body:
          "Product management for global data products — owning the roadmap rather than a delivery date. " +
          "Unified 20+ disparate economic models into one Power Platform decision tool for the renewables " +
          "portfolio, rebuilt global FP&A reporting on Power BI with the upskilling programme attached, and " +
          "architected a Carbon Scenario tool that automated emissions estimation for strategic planning.",
        highlight: "20+ economic models unified · multi-billion-dollar portfolio",
        scope: "Global data products · renewables, FP&A, ESG",
        logos: [{src:"img/logo-shell.svg", alt:"Shell"}, {src:"img/logo-powerbi.svg", alt:"Power BI"}],
        orgNote: "Shell · Digitalization",
        roles: [
          { title: "Digitalization Product Manager", org: "Shell", start: 2022.9, end: 2026.05, team: null, track: "digital" }
        ]
      },
      {
        id: "a7",
        act: "Act VII", numeral: "VII",
        period: "2026 — now",
        title: "Independent",
        heading: "Same work, chosen clients",
        body:
          "Now consulting independently on the same problems: Power BI and Fabric platforms, finance and " +
          "credit analytics, AI agents built on Copilot Studio, and Power Platform automation — plus " +
          "HRDC-claimable corporate training for Malaysian organisations building the capability in-house.",
        highlight: "Available for consulting and permanent roles",
        scope: "Independent practice · Kuala Lumpur",
        logos: [{src:"img/logo-powerbi.svg", alt:"Power BI"}, {src:"img/logo-fabric.svg", alt:"Microsoft Fabric"},
                {src:"img/logo-copilot.png", alt:"Copilot Studio"}, {src:"img/logo-hrdcorp.png", alt:"HRD Corp certified trainer"}],
        orgNote: "Independent",
        roles: [
          { title: "Independent BI & Automation Consultant", org: "Freelance", start: 2026.1, end: 2026.62, team: null, track: "independent" }
        ]
      }
    ]
  },

  /* ---------- 4. WORK ----------
     kind: "powerbi"  → live report embed on click
           "video"    → video embed on click
           "diagram"  → built-in architecture graphic, no embed          */
  projects: [
    {
      id: "agent-variance",
      category: "AI & Automation",
      domain: "Finance",
      no: "01",
      kind: "video",
      title: "AI Finance Agent — Variance Analysis",
      meta: "Microsoft Copilot Studio",
      featured: true,
      image: "img/agent-copilot.jpg",
      desc: "An agent that produces the monthly variance pack end to end. It reads the month's governed workbook, decides which movements are material enough to mention, drafts the commentary in the finance team's house style while carrying forward last month's story, builds the branded Word pack, and routes it to the FP&A Manager in Teams for approval. Nothing is distributed until a human presses Approve. Built entirely with no-code orchestration on governed SharePoint sources.",
      use:  "Month-end close and FP&A reporting teams who want the assembly work removed without giving up editorial control or the audit trail.",
      tags: ["Copilot Studio", "AI Agents", "Power Automate", "SharePoint Governance", "FP&A", "Process Automation"],
      signals: [
        { v: "Human-in-loop", k: "Mandatory approval gate" },
        { v: "Governed", k: "Inherits SharePoint permissions" },
        { v: "Audit-ready", k: "Full run log per cycle" }
      ],
      note: "Illustrative demo built on fictional data. Timings shown in the walkthrough are configurable estimates.",
      video: "https://drive.google.com/file/d/1C7codAiriWshDoSHvSMlEpT22fQtyxaC/preview",
      videoLink: "https://drive.google.com/file/d/1C7codAiriWshDoSHvSMlEpT22fQtyxaC/view"
    },
    {
      id: "pbi-engine",
      category: "AI & Automation",
      domain: "Design & Delivery",
      no: "02",
      kind: "diagram",
      title: "Power BI Automation Engine — an AI Agent",
      meta: "Built on Claude · self-improving",
      featured: true,
      desc: "An AI agent I designed and built on Claude that turns a brief into a production-grade Power BI deliverable. It works from a curated knowledge base I maintain — design references, themes and hard-won build rules — and runs a mockup stage that agrees the look and the story before a single measure is written. It then generates the project files itself and validates them before anything ships. The part that matters is the last loop: every failure gets written back as a rule the agent reads next time, so the same mistake cannot happen twice and each project starts further ahead than the last. This site's other Power BI work was built through it.",
      use:  "Teams producing reports repeatedly who want consistent design quality and fewer rebuild cycles — and anyone evaluating whether AI agents can do real delivery work rather than demos.",
      tags: ["Claude", "AI Agents", "Power BI", "Design Systems", "Automation", "Knowledge Management"],
      signals: [
        { v: "Agent-driven", k: "Built and run on Claude" },
        { v: "Design-first", k: "Mockup agreed before build" },
        { v: "Compounding", k: "Every failure becomes a rule" }
      ],
      note: "Architecture shown at concept level. Implementation detail withheld."
    },
    {
      id: "fabric-o2c",
      category: "Data Platform",
      domain: "Supply Chain & Finance",
      no: "03",
      kind: "architecture",
      title: "Order-to-Cash on Microsoft Fabric — End to End",
      meta: "SAP S/4HANA → Lakehouse → Ontology",
      featured: true,
      desc: "A complete order-to-cash platform for a fictional global furniture manufacturer, built across seven Microsoft Fabric components rather than as a report on someone else's data. A synthetic SAP S/4HANA estate — genuine table and field names, MANDT client, DATS date strings, ALPHA leading-zero keys — is mirrored into OneLake, conformed through a medallion Lakehouse, and modelled as a Kimball star at order-line grain. On top sit a Direct Lake semantic model, an ontology bound live to Gold, and a five-page report tracing 16,175 order lines through 19,578 complete order → delivery → invoice → cash paths. The decision I would defend hardest is reporting on-time delivery twice: 61.3% against the date the customer asked for, 5.4% against the date the business confirmed internally. Both are correct, and publishing one alone would have hidden a modelling choice worth fifty percentage points. What did not get finished is published as plainly as what did — the Data Pipeline stops at one verified Copy activity, and Fabric Graph was abandoned once its edges failed to survive a reopen.",
      use:  "Data and finance leaders evaluating Fabric for an SAP estate, and anyone who wants to see a lakehouse, semantic model and ontology working as one system instead of three separate demos.",
      tags: ["Microsoft Fabric", "SAP S/4HANA", "OneLake", "Lakehouse", "Medallion Architecture", "Direct Lake", "Ontology", "PySpark", "Dataflow Gen2", "Semantic Modelling", "DAX", "Order to Cash"],
      signals: [
        { v: "7 components", k: "Six built complete, one left partial and named as such" },
        { v: "16,175 lines", k: "Order-line grain preserved from SAP source to report" },
        { v: "61.3% / 5.4%", k: "On-time against the requested date, then the confirmed one" }
      ],
      guide: "https://biventure2025.github.io/nordhaus-o2c-fabric/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/nordhaus-o2c-fabric",
      note: "Synthetic data; Nordhaus Group is fictional. Published as a rebuildable reference — DDL, notebooks, all 24 measures and a nine-step walkthrough, with the known gaps documented rather than trimmed."
    },
    {
      id: "fabric-fpna-close",
      diagram: "fpnaDiagram",
      category: "Data Platform",
      domain: "Group Finance & Consolidation",
      no: "04",
      kind: "architecture",
      title: "Month-End Close & Consolidation on Microsoft Fabric",
      meta: "SAP BW extracts → Lakehouse → Writeback",
      featured: true,
      desc: "Every month a group finance team receives spreadsheets from SAP BW, consolidates thirty legal entities by hand, types commentary into a second workbook and adjustments into a third, then emails the result. The obvious fix \u2014 change the source systems \u2014 was off the table: the ERP roadmap is frozen for two years. So this platform starts from the same Excel drops the team already receives, and nothing in SAP or BW was touched. Fabric ingests them under audit control, then walks a real ownership tree: adding thirty entities up gives group EBITDA of 5,410.3m, consolidating them properly gives 5,121.5m, and 320.1m of that belongs to minority shareholders. The 289m gap is the difference between a spreadsheet and a consolidation. What I would show first is a month that is not clean \u2014 the quality gate blocks the period, the close pipeline goes red instead of quietly reporting success, and an alert fires two seconds later. Commentary and adjustments are typed into the report itself and flow into the next consolidated number, with the warehouse holding the audit trail and nobody able to approve their own.",
      use: "Group finance and consolidation teams whose ERP cannot be touched, and anyone who wants to see a close that controls itself \u2014 writeback, a quality gate and alerting \u2014 rather than a dashboard that only reports.",
      tags: [
        "Microsoft Fabric",
        "SAP BW",
        "Financial Consolidation",
        "Month-End Close",
        "User Data Functions",
        "Translytical Task Flow",
        "Direct Lake",
        "Data Pipeline",
        "Data Activator",
        "Warehouse",
        "Calculation Groups",
        "DAX"
      ],
      signals: [
        { v: "Zero source change", k: "SAP and BW frozen; Excel drops are the only integration surface" },
        { v: "49 / 49", k: "Writeback tests green, including three refusals and self-approval" },
        { v: "2 seconds", k: "From a blocked close going red to the alert firing" }
      ],
      guide: "https://biventure2025.github.io/globalenergy-fpna-fabric/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/globalenergy-fpna-fabric",
      note: "Synthetic data; GlobalEnergy Group is fictional and no figure represents a real company. Published as a rebuildable reference \u2014 notebooks, SQL, the semantic model, the pipeline definition and a step-by-step walkthrough, with the failures left in."
    },
    {
      id: "fabric-meridianpay-rti",
      diagram: "meridianDiagram",
      category: "Data Platform",
      domain: "Payments & Fraud Risk",
      no: "05",
      kind: "architecture",
      title: "Real-Time Payments Risk on Microsoft Fabric",
      meta: "Eventhouse \u2192 reflexes \u2192 Direct Lake \u2192 self-grading",
      featured: true,
      desc: "A card acquirer runs 1,500 payment terminals across 600 merchants. Card testing is caught by a nightly batch the next morning; a compromised terminal by a chargeback six weeks later; a dead terminal when the merchant phones to ask why they took no money today. This platform puts all of it on one event stream \u2014 9.7 million events into a Fabric Eventhouse, where the transformation layer is KQL update policies and materialized views rather than Bronze/Silver/Gold notebooks. One Spark notebook in the entire build. Four reflexes fire on patterns instead of schedules, and the fourth decomposes every issuer against its own baseline rather than a fixed threshold, because 92% approval is healthy for one BIN and alarming for another. The semantic model reads the event store's own Delta files with no Gold layer beneath it. And then the part most demos skip: when the chargebacks arrive thirty to sixty days later, the platform grades every alert it raised and publishes its own precision \u2014 by cohort of how mature the evidence is, never as one blended number, with the unguarded measures bound to zero visuals and a lint rule proving it on every run. The failures are published too: two mandatory components were never built, and a precision of 1.000 is recorded as inadmissible because the alert set was constructed from the episode it was graded against.",
      use: "Acquirers, PSPs and fraud teams who need detection in seconds rather than overnight \u2014 and anyone who wants to see a risk platform that measures how good its own alerts are instead of only raising them.",
      tags: [
        "Microsoft Fabric",
        "Real-Time Intelligence",
        "Eventhouse",
        "KQL",
        "Update Policies",
        "Materialized Views",
        "Data Activator",
        "Real-Time Dashboard",
        "Direct Lake",
        "Anomaly Detection",
        "Payments",
        "Fraud Analytics",
        "DAX"
      ],
      signals: [
        { v: "0 notebooks", k: "In the transformation layer. Three KQL update policies and three materialized views do Silver and Gold \u2014 the one Spark notebook in the build only loads the backfill" },
        { v: "60 of 60", k: "Terminal outages found, at a precision of 0.163 \u2014 published rather than tuned, and gated on a control that had to return 0 first" },
        { v: "186 graded", k: "Every alert scored by how mature its evidence is. Precision by cohort, never one blended number" }
      ],
      guide: "https://biventure2025.github.io/meridianpay-rti-fabric/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/meridianpay-rti-fabric",
      note: "Synthetic data; Meridian Pay is fictional and no figure represents a real company, merchant or cardholder. Published as a rebuildable reference \u2014 the generator, 18 KQL scripts, the dashboard as source, the model, the report generator and a step-by-step walkthrough, with the failures left in."
    },
    {
      id: "credit-loss-desk",
      category: "Analytic Dashboard",
      domain: "Credit & Risk",
      no: "06",
      kind: "powerbi",
      title: "Credit Loss Desk — Seri Lembayung Credit",
      meta: "Power BI · Python · DAX functions · MFRS 9",
      featured: true,
      image: "img/credit-loss-desk.jpg",
      desc: "A lender sets money aside for loans it expects to lose. This report says how much, what moved it this year, and what happens if the economy turns: move a slider and every loan is recalculated inside the report. In the sample data the allowance rose 89% to RM 7.4M, and one product explains all of it. The report also marks its own default model: it expected 4 defaults in that product, and 14 happened. Seven pages cover the overview, the movement with its month-end journal, stages, a stress test, the borrowers to call first, and the model's record.",
      use:  "Heads of credit and finance teams that have to explain the MFRS 9 or IFRS 9 allowance at month end, and defend it to a board or an auditor.",
      tags: ["Power BI", "DAX", "DAX User-Defined Functions", "Python", "Credit Management", "Risk Modelling", "IFRS 9", "Stress Testing", "Financial Analysis"],
      signals: [
        { v: "117,303", k: "Monthly loan allowances equal to a second calculation, loan by loan" },
        { v: "RM 13.3M", k: "Allowance if unemployment rises 2 points and property falls 20%, against RM 7.4M booked" },
        { v: "4 → 14", k: "Defaults expected and defaults that happened in SME revolving credit, shown on the report's own page" }
      ],
      guide: "https://biventure2025.github.io/credit-loss-desk/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/credit-loss-desk",
      note: "Made-up loans from a seeded generator, November 2023 to October 2026; Seri Lembayung Credit is invented. The unemployment rate is real (Department of Statistics Malaysia, CC BY 4.0). The limits are named: scenario weights and the effect of unemployment on defaults are assumptions, and property prices do not come from a published index.",
      url: "https://app.powerbi.com/view?r=eyJrIjoiNWRmYTFmMjQtNGIxYi00M2IxLWE4MWMtNDYxMWU3MjQyMjZiIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "biz-performance",
      category: "Analytic Dashboard",
      domain: "Business Performance",
      no: "07",
      kind: "powerbi",
      title: "Integrated Energy — Executive Scorecard",
      meta: "7 chapters",
      featured: true,
      image: "img/biz-performance.jpg",
      desc: "An enterprise scorecard for an integrated energy business spanning oil and gas, LNG, solar and wind. Composite indices roll performance, financial health and ESG into figures a board can hold in its head, and every page closes with a stated recommendation rather than leaving the reader to interpret a chart.",
      use:  "Executive and board reporting where performance, ESG and safety need to be read together rather than in separate packs.",
      tags: ["Power BI", "Microsoft Fabric", "Business Analysis", "ESG Reporting", "Data Visualization", "Executive Reporting", "Energy Sector"],
      signals: [
        { v: "Board-ready", k: "Recommendation on every page" },
        { v: "Composite scoring", k: "Performance · finance · ESG" },
        { v: "Multi-segment", k: "Fossil and renewable together" }
      ],
      note: "Synthetic scaffolded data, for demonstration.",
      url: "https://app.powerbi.com/view?r=eyJrIjoiYmI0NDNmNmUtMmQ0Mi00MzA4LTg3ZDQtMGE4MzU1OGNkZTZhIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "mass-balance",
      category: "Analytic Dashboard",
      domain: "Operations",
      no: "08",
      kind: "powerbi",
      title: "Refinery Mass Balance Analytics",
      meta: "Single canvas",
      image: "img/mass-balance.jpg",
      desc: "An operational control view that traces material from crude feeds through each processing unit to finished product on one screen. Measured volumes are set against reconciled volumes so closure gaps surface immediately, with unit utilisation, yield variance and margin by crude sitting alongside — the layout a control room actually reads.",
      use:  "Refinery and plant operations teams doing process reconciliation, yield accounting and mass-balance control.",
      tags: ["Power BI", "Microsoft Fabric", "Data Visualization", "Operations Analytics", "Process Reconciliation", "Data Modelling"],
      signals: [
        { v: "Sankey flow", k: "Crude → unit → product" },
        { v: "Reconciliation", k: "Measured vs balanced" },
        { v: "Control-room", k: "One canvas, no drilling" }
      ],
      note: "Fictional dataset, built for learning and exploration.",
      url: "https://app.powerbi.com/view?r=eyJrIjoiMjdkNzk2MTEtODU1Ny00Y2E1LWJiNzktMzJjZWQwODIxNTQ1IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "wc-round3",
      category: "Analytic Dashboard",
      domain: "Data Storytelling",
      no: "09",
      kind: "powerbi",
      title: "Budget Doesn't Buy Hits. It Buys Floors.",
      meta: "5 chapters",
      award: "World Champs · Round 3",
      featured: true,
      image: "img/wc-round3.jpg",
      desc: "An editorial data story about investment risk, told through film budgets. The finding is counter-intuitive: the smallest and largest budgets return about the same, but for opposite reasons — one wins by lottery, the other by floor — and the middle is where the money goes to die. A dedicated closing chapter sets out what the data cannot support, which is the part most dashboards leave out.",
      use:  "Investment and portfolio communication where the audience needs the conclusion and its limits, not a wall of charts.",
      tags: ["Power BI", "Microsoft Fabric", "Data Storytelling", "Data Visualization", "Statistical Analysis", "DAX", "Editorial Design"],
      signals: [
        { v: "Competition entry", k: "Dataviz World Champs" },
        { v: "Distribution analysis", k: "Full spread, not averages" },
        { v: "States its limits", k: "Dedicated method chapter" }
      ],
      note: "Power BI Dataviz World Champs Barcelona 2026 — Round 3. Featured on the Microsoft Fabric Community blog.",
      community: "https://community.fabric.microsoft.com/t5/Power-BI-Community-Blog/Power-BI-Dataviz-World-Champs-Round-3/ba-p/5323477",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiNTAxYmQ1MWEtYzlhOS00NDM3LTliOTgtOTY0NWFiODc5ZmJlIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "wc-round1",
      category: "Analytic Dashboard",
      domain: "Business Performance",
      no: "10",
      kind: "powerbi",
      title: "PitchSide Pro — Revenue Performance",
      meta: "5 chapters",
      award: "World Champs · Round 1",
      image: "img/wc-round1.jpg",
      desc: "An executive briefing that answers how the business performed and, more usefully, why. Rather than presenting revenue and margin and leaving interpretation to the reader, each visual carries a written headline stating what it shows — and the analysis separates growth coming from more customers and orders from growth coming from conversion or basket size.",
      use:  "Executive scorecards and board packs that need a plain-English answer rather than a chart to interpret.",
      tags: ["Power BI", "Microsoft Fabric", "Business Analysis", "Data Visualization", "DAX", "Executive Reporting", "Growth Analytics"],
      signals: [
        { v: "Insight-led", k: "Written headline per visual" },
        { v: "Driver analysis", k: "Volume vs value separated" },
        { v: "Competition entry", k: "Dataviz World Champs" }
      ],
      note: "Power BI Dataviz World Champs Barcelona 2026 — Round 1. Featured on the Microsoft Fabric Community blog.",
      community: "",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiMWYyY2RmNzEtMDY0Ni00ZjI5LWJmMGItZTAwOTY3YzBkMWM1IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "lending",
      category: "Analytic Dashboard",
      domain: "Credit & Risk",
      no: "11",
      kind: "powerbi",
      title: "Lending Portfolio Snapshot",
      meta: "3 chapters",
      image: "img/lending.jpg",
      desc: "An approval-performance view built to answer whether the credit policy is drawing the line in the right place. Approved and rejected applications are shown as mirrored distributions so the gap between them is legible at a glance, then broken down by age band, risk profile and demographic driver to expose where the cut-off is doing real work and where it is only adding friction.",
      use:  "Consumer lending teams calibrating credit policy, monitoring approval rates and reviewing scorecard cut-offs.",
      tags: ["Power BI", "Microsoft Fabric", "Credit Management", "Risk Analytics", "Data Visualization", "Cohort Analysis"],
      signals: [
        { v: "Policy calibration", k: "Where the cut-off bites" },
        { v: "Mirrored view", k: "Approved against rejected" },
        { v: "Cohort breakdown", k: "Age and demographic" }
      ],
      note: "Illustrative data, for training purposes.",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiMmZiZjIwZTMtNGU2ZS00MzI1LTg1NTQtYjE5MjhkYWNlODJiIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "capital-projects",
      category: "Analytic Dashboard",
      domain: "Operations",
      no: "12",
      kind: "powerbi",
      title: "Capital Projects Portfolio Control Tower",
      meta: "3 chapters",
      image: "img/capital-projects.jpg",
      desc: "Portfolio oversight across a programme of utility infrastructure builds — water, wastewater, grid, solar and desalination. Progress and budget variance sit next to the actual reason each delayed project is delayed, and contractors are plotted on cost discipline against on-time delivery, which turns a vague sense of who is difficult into something you can put in front of a procurement review.",
      use:  "Capital programme governance and contractor management across a portfolio of concurrent projects.",
      tags: ["Power BI", "Microsoft Fabric", "Project Management", "Portfolio Analytics", "Data Modelling", "Geospatial", "Contractor Performance"],
      signals: [
        { v: "Portfolio control", k: "Concurrent projects, one view" },
        { v: "Root cause", k: "Why each delay happened" },
        { v: "Contractor scoring", k: "Cost against schedule" }
      ],
      note: "Fictitious demonstration data, built for proposal purposes.",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZWJiYjk4Y2EtNjIwNS00YmExLWFiMGMtZTNlNTVhOGNmYWZiIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "financial-statement",
      category: "Analytic Dashboard",
      domain: "Finance",
      no: "13",
      kind: "powerbi",
      title: "Investment Metrics — Corporate Financial Health",
      meta: "3 chapters",
      image: "img/financial-statement.jpg",
      desc: "The ratio set an analyst or lender actually reads before making a decision — cash generation, coverage, yield, leverage and gearing — trended together over a multi-year window so the direction of travel is visible rather than a single-point snapshot. Deliberately spare: high contrast, no ornament, nothing competing with the numbers.",
      use:  "Investor relations, treasury and lender reporting, or assessing the financial health of a counterparty.",
      tags: ["Power BI", "Microsoft Fabric", "Financial Analysis", "DAX", "Ratio Analysis", "Treasury", "Data Visualization"],
      signals: [
        { v: "Investor-grade", k: "The ratios lenders ask for" },
        { v: "Cash and leverage", k: "Read side by side" },
        { v: "Trend-first", k: "Direction over snapshot" }
      ],
      note: "Three-chapter analytical pack.",
      url: "https://app.powerbi.com/view?r=eyJrIjoiMWNmYTNjNjEtYmYyZi00MWY4LTkwZGQtNWEzMDdlNDE3NjhiIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "lego-life",
      category: "Analytic Dashboard",
      domain: "Data Storytelling",
      no: "14",
      kind: "powerbi",
      title: "My Life, In LEGO Bricks",
      meta: "5 chapters",
      award: "World Champs · Round 2",
      image: "img/lego-life.jpg",
      desc: "Four decades of personal history told entirely through the LEGO catalogue, beginning with the set released the year I was born. Sets grew, palettes widened, themes came and went — and read in sequence the catalogue turns into a biography. Proof that engagement is a design problem, not a data problem.",
      use:  "Brand and engagement storytelling — showing that an ordinary catalogue dataset can hold an audience.",
      tags: ["Power BI", "Microsoft Fabric", "Data Storytelling", "Data Visualization", "Custom Visuals", "SVG in DAX", "Narrative Design"],
      signals: [
        { v: "Scrollytelling", k: "Guided, inside Power BI" },
        { v: "Custom visuals", k: "HTML and SVG built in DAX" },
        { v: "Competition entry", k: "Dataviz World Champs" }
      ],
      note: "Power BI Dataviz World Champs Barcelona 2026 — Round 2. Featured on the Microsoft Fabric Community blog.",
      community: "",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZGE1MGYyMTgtMWEzOC00YjlhLWJmNmUtOTEyOThiY2JmMTg4IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "lego-grey",
      category: "Analytic Dashboard",
      domain: "Data Storytelling",
      no: "15",
      kind: "powerbi",
      title: "The Great Grey — LEGO's Colour Story",
      meta: "4 chapters",
      award: "World Champs · Round 2",
      image: "img/lego-grey.jpg",
      desc: "A companion piece testing a belief LEGO fans hold strongly: that sets have quietly become greyer. The catalogue's full colour history is used as its own evidence, with colour encoding the data rather than merely decorating it — and the answer is more interesting than either side of the argument expects.",
      use:  "Hypothesis testing and myth-busting analysis, where the audience arrives with a prior belief to be tested.",
      tags: ["Power BI", "Microsoft Fabric", "Data Storytelling", "Data Visualization", "Hypothesis Testing", "Colour Theory"],
      signals: [
        { v: "Hypothesis test", k: "Belief against the record" },
        { v: "Colour as data", k: "Encoding, not decoration" },
        { v: "Competition entry", k: "Dataviz World Champs" }
      ],
      note: "Power BI Dataviz World Champs Barcelona 2026 — Round 2. Featured on the Microsoft Fabric Community blog.",
      community: "",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiOTE5ZWY1YTctOWIyOS00NTQ3LWIwZmItNTI1NDFhNjQ5Y2M2IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "fabric-velotrack-live-logistics",
      diagram: "veloDiagram",
      category: "Data Platform",
      domain: "Logistics & Fleet Telemetry",
      no: "16",
      kind: "architecture",
      title: "Live Logistics & Fleet Telemetry on Microsoft Fabric",
      meta: "Eventstream → Materialized Lake Views → ML scoring → Ontology + Agent",
      featured: true,
      desc: "A parcel-logistics operator watches roughly 120 vehicles across 8 depots and 15 routes live, rather than the next morning. GPS pings and depot scan events stream through a Fabric Eventstream into OneLake, where three Materialized Lake Views declare Silver and five declare Gold — the entire transformation layer is eight declarative views, with no hand-orchestrated Spark ETL touching the shipment-status or route-performance tables. A scoring notebook grades every active shipment's late-delivery risk on a strict train/score split, so the injected truth built into the story never leaks into the features that predict it. A Direct Lake model and a five-page report read the same Gold tables the ontology binds to, so when a Data Agent turned out unsupported on this tenant's trial SKU, an OperationsAgent substituted in the same session at zero build cost. The whole estate — Eventstream, Lakehouse, Variable Library, semantic model — deploys from a Git-integrated folder of item definitions in one workspace. The failures are published too: a live-replay leg of the pipeline posts cleanly but is never reflected in Bronze, and the platform's own hypothesis about whether this deployment approach is faster than its predecessor could not be tested, because the channel it depends on was never reachable.",
      use: "Ops and network planning teams who need to see the fleet live rather than in a next-morning batch — and anyone evaluating whether Fabric's newer declarative and agent components (Materialized Lake Views, Ontology, OperationsAgent) hold up against a build that tries to use all of them at once.",
      tags: [
        "Microsoft Fabric",
        "Real-Time Intelligence",
        "Eventstream",
        "Materialized Lake Views",
        "Direct Lake",
        "Machine Learning",
        "Ontology",
        "OperationsAgent",
        "Fleet Telemetry",
        "Logistics Analytics",
        "Git Integration",
        "DAX"
      ],
      signals: [
        { v: "8 MLVs", k: "Declarative Silver + Gold — the transformation layer holds no hand-orchestrated Spark ETL" },
        { v: "9.60% late rate", k: "Cross-verified three independent ways — the scoring notebook, the semantic model, and the agent's own DAX" },
        { v: "0 validator errors", k: "5-page report, 53 visuals, clean on first pass — both the engine linter and the official PBIR CLI" }
      ],
      guide: "https://biventure2025.github.io/velotrack-live-logistics-fabric/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/velotrack-live-logistics-fabric",
      note: "Synthetic data; VeloTrack Logistics is fictional and no figure represents a real fleet, shipment or driver. Published as a rebuildable reference — the generator, the declarative MLV layer, the scoring notebook, the semantic model and a step-by-step walkthrough, with the failures left in."
    },
    {
      id: "fabric-palmdesk-ctrm",
      diagram: "palmDiagram",
      category: "Data Platform",
      domain: "Commodity Trading & Risk (CTRM)",
      no: "17",
      kind: "architecture",
      title: "CTRM Post-Go-Live Analytics on Microsoft Fabric",
      meta: "Warehouse \u2192 five T-SQL risk engines \u2192 Direct Lake \u2192 four-page report",
      featured: true,
      desc: "A palm oil trading desk closes its books every day, not every month \u2014 and by the next morning someone has to answer what the desk holds, what it is worth, why that changed, who is over their credit limit, and whether the hedges still work. Most desks answer out of a CTRM system\u2019s canned reports plus a spreadsheet, and the spreadsheet is where the answers actually live. This estate puts all five answers on one platform, recomputed from source every business day. Five T-SQL engines in a Fabric Warehouse price the forward curve to each contract\u2019s tenor, mark the book to market, decompose the day\u2019s P&L into six buckets \u2014 new trades, price, FX, time, amendments, and a residual that stays visible rather than absorbed \u2014 grade every counterparty against its limit, and run an IFRS 9 effectiveness test per designated hedge relationship. Nothing is derived in DAX: a Direct Lake model reads results the Warehouse computed, and a four-page report reads the model. Every figure on every page was checked against a number computed independently in T-SQL before the render was ever opened, because a report bound to a broken model and one bound to a working model are pixel-identical. That is not a hypothetical here \u2014 it is what the project spent most of two sessions learning, and both the finding and the failures are published with it.",
      use: "Commodity trading desks and treasury teams that need a daily position, valuation and exposure picture their CTRM system does not give them \u2014 and anyone evaluating Direct Lake over a Fabric Warehouse, where the connector that works for a Lakehouse silently does not.",
      tags: [
        "Microsoft Fabric",
        "Data Warehouse",
        "T-SQL",
        "Direct Lake",
        "Commodity Trading",
        "CTRM",
        "Mark-to-Market",
        "P&L Attribution",
        "Credit Exposure",
        "IFRS 9 Hedge Accounting",
        "Calculation Groups",
        "DAX"
      ],
      signals: [
        { v: "39 / 39", k: "Control totals reconciled against a second, independent implementation of the same spec \u2014 then re-run and proven deterministic" },
        { v: "Direct Lake on SQL", k: "A Warehouse binds through Sql.Database, not the OneLake connector \u2014 the wrong form validates, reads back intact, draws every table, and never binds one" },
        { v: "82 measures", k: "12 tables, 108 columns, 13 relationships and 3 calculation groups \u2014 no import, no refresh" },
        { v: "0 validator errors", k: "4 pages, every value read against a Warehouse figure computed first \u2014 including at the grand total, which caught a calculation item that was structurally perfect and meaningless" }
      ],
      guide: "https://biventure2025.github.io/palmdesk-ctrm-fabric/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/palmdesk-ctrm-fabric",
      note: "Synthetic data, fixed seed, 120 business days; Serantau Palm Trading Sdn. Bhd. is fictional and no figure represents a real trade, counterparty or price. Published as a rebuildable reference \u2014 the generator, the SQL engines, the semantic model, the report and a step-by-step walkthrough \u2014 with the gaps named: the open mirrored database is dropped and the Activator rules are documented, not live."
    },
    {
      id: "fabric-straitsline-ocean-freight",
      diagram: "straitsDiagram",
      category: "Data Platform",
      domain: "Ocean Freight & Port Operations",
      no: "18",
      kind: "architecture",
      title: "Ocean Freight Operations on Microsoft Fabric",
      meta: "Eventstream \u2192 KQL geofence \u2192 Fabric Map \u2192 Materialized Lake Views \u2192 Direct Lake",
      featured: true,
      desc: "A container feeder line working the Straits of Malacca needs a few answers every day: where the ships are, which port is slow, which boxes have stayed past their free days, and whether each voyage pays for itself. In this estate the port calls come from the ships themselves. Simulated AIS positions stream through a Fabric Eventstream into an Eventhouse, and a KQL geofence turns each entry into and exit from a port polygon into an arrival or a departure, with no one keying in a time. A Fabric Map draws the fleet, the port polygons and the routes as three live layers over the same tables the geofence reads, so the picture cannot disagree with the port calls. Eight Materialized Lake Views build Silver and Gold, including demurrage against a tariff held in the Variable Library and a voyage contribution margin, and a Direct Lake model and a four-page report read Gold in place. Every headline figure was checked against a value computed somewhere else before anyone looked at a chart. The gaps are published with it: the ontology bound over Gold but its graph never materialized, so the five multi-hop questions are answered in SQL instead, and the margin is a contribution margin, because there is no bunker or port-cost data to make it a P&L.",
      use: "Liner and feeder operators, port and terminal teams, and anyone who wants arrivals derived from vessel positions rather than keyed in \u2014 and anyone evaluating Fabric\u2019s real-time pieces (Eventstream, Eventhouse, Fabric Maps, Materialized Lake Views) together in one build.",
      tags: [
        "Microsoft Fabric",
        "Real-Time Intelligence",
        "Eventstream",
        "Eventhouse",
        "KQL",
        "Fabric Maps",
        "Materialized Lake Views",
        "Direct Lake",
        "Ocean Freight",
        "Demurrage",
        "Git Integration",
        "DAX"
      ],
      signals: [
        { v: "300 / 300", k: "Port calls derived from ship positions by a KQL geofence matched the generator\u2019s ground truth \u2014 offline first, then on the tenant" },
        { v: "43 / 43", k: "Data checks pass across eight Materialized Lake Views, Silver to Gold, with the lineage visible in Fabric" },
        { v: "9 / 9", k: "Model figures tied to frozen control totals match exactly \u2014 25 measures read Gold through Direct Lake" },
        { v: "3 live layers", k: "Fabric Map: vessels, port polygons and routes over the same Eventhouse tables the geofence reads" }
      ],
      guide: "https://biventure2025.github.io/straitsline-ocean-freight-fabric/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/straitsline-ocean-freight-fabric",
      note: "Synthetic data, fixed seed, 60 days; StraitsLine is fictional and no figure represents a real vessel, voyage or customer. The ten port positions are real approximate coordinates. Published as a rebuildable reference \u2014 the generator, the KQL, the map, the views, the model, the report and a step-by-step walkthrough \u2014 with the gaps named: no graph queries, and contribution margin rather than P&L."
    },
    {
      id: "fabric-rimbun-credit-desk",
      diagram: "rimbunDiagram",
      category: "Operations Loop",
      domain: "Credit Management & Receivables",
      no: "19",
      kind: "architecture",
      title: "A Credit Control Desk on Microsoft Fabric and Power Platform",
      meta: "Materialized Lake Views \u2192 ML + scorecard \u2192 MFRS 9 provision \u2192 Dataverse app and flows \u2192 Direct Lake",
      featured: true,
      desc: "A credit control desk at a B2B distributor answers the same questions every day: who owes what, who is getting riskier, how much provision to hold, and who should approve this limit request or held order. In this build the numbers and the decisions sit on one loop. Synthetic ERP receivables for 600 trade customers land in a Fabric Lakehouse, and eight Materialized Lake Views build exposure, ageing and payment behaviour that reconcile to the source to the cent. A registered ML model and a points scorecard grade every customer; the scorecard is the champion because it is nearly as good and a credit manager can explain it. An MFRS 9 provision matrix turns roll rates into the expected credit loss. Gold scores reach a canvas app on Dataverse, two approval flows route each request by a limit-of-authority matrix and log the decision, and a Copy job carries every request and decision back into the lake for a Direct Lake model and a six-page report. A pipeline chains the refresh with a verdict gate after every notebook. The gaps are published with it: no from-scratch redeploy was run, and only the two lower approval tiers were tested end to end.",
      use: "Credit and receivables teams at distributors and manufacturers, and anyone who wants to see Fabric data science, Dataverse and Power Automate working on one loop rather than side by side.",
      tags: ["Microsoft Fabric", "Materialized Lake Views", "MLflow", "Credit Scoring", "MFRS 9 ECL", "Dataverse", "Power Apps", "Power Automate", "Copy Job", "Direct Lake", "Git Integration", "DAX"],
      signals: [
        { v: "RM 546,880", k: "Expected credit loss on RM 156.1m of open receivables, equal three ways by query" },
        { v: "0.709 / 0.692", k: "Out-of-time test AUC, ML model against the points scorecard; the explainable scorecard is the champion" },
        { v: "263,402 rows", k: "Generated, landed and reconciled to the cent through eight Materialized Lake Views" },
        { v: "10 min 23 s", k: "Full refresh pipeline, 13 of 13 activities, with a verdict gate after every notebook" }
      ],
      guide: "https://biventure2025.github.io/rimbun-niaga-credit-desk-fabric/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/rimbun-niaga-credit-desk-fabric",
      note: "Synthetic data, fixed seed, January 2024 to October 2026; Rimbun Niaga Distribution Sdn Bhd is fictional and no figure represents a real company or person. Published as a rebuildable reference: the generator, the views, scoring and ECL, the Dataverse solution with the app and flows, the model, the report and a step-by-step walkthrough, with the gaps named."
    },
    {
      id: "halloween-fear-costume",
      category: "Analytic Dashboard",
      domain: "Data Storytelling",
      no: "20",
      kind: "powerbi",
      title: "Fear Changes Costume",
      meta: "1 page \u00b7 4 Deneb visuals",
      award: "Halloween Contest 2026",
      image: "img/fear-costume.jpg",
      desc: "A Halloween survey asked 105 people for their fears as a child and their fears now. One portrait poster answers it: we outgrew the fears Halloween is made of \u2014 48 people afraid of the dark and the supernatural as children, 14 now \u2014 but not fear itself, which moved to loss, money and the future (28 \u2192 66). A graveyard of headstones, candles and new graves carries the argument, a slope chart shows only three fears staying in the top twelve, and the data community\u2019s own nightmare closes it. Four Deneb visuals, an intro that plays once and stops, and every label measured offline on canvas before Power BI ever drew it.",
      use: "Single-page editorial storytelling \u2014 how far one portrait page can carry an argument, and how to make a custom-visual layout provably legible before it ships.",
      tags: [
        "Power BI",
        "Deneb",
        "Vega",
        "Data Storytelling",
        "Data Visualization",
        "Custom Visuals",
        "Accessibility",
        "Editorial Design"
      ],
      signals: [
        { v: "48 \u2192 14", k: "People afraid of the dark and the supernatural, as a child and now" },
        { v: "961 labels", k: "Measured offline on canvas for size, clipping and overlap \u2014 0 issues" },
        { v: "States its limits", k: "Self-reported, people not picks, groupings named on the page" }
      ],
      guide: "https://biventure2025.github.io/halloween-fear-pbi-deneb/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/halloween-fear-pbi-deneb",
      note: "Microsoft Fabric Community Halloween Data Visualization Contest 2026 \u2014 provided dataset only, 105 respondents, unmodified.",
      url: "https://app.powerbi.com/view?r=eyJrIjoiZDBjMGFkNTEtOTQ4MC00Nzc2LWIwM2UtNzg5Yzk3NWVhNzJmIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "wc2027-goodnight-inn",
      category: "Analytic Dashboard",
      domain: "Investment Strategy",
      no: "21",
      kind: "powerbi",
      title: "Goodnight Inn \u2014 Own the Guest",
      meta: "2 pages \u00b7 hidden explainer",
      award: "World Champs 2027 \u00b7 Round 1",
      image: "img/goodnight-inn.jpg",
      desc: "Pillow & Key gives each hotel brand a budget and a list of projects. Goodnight Inn fills more rooms than ever but keeps less of each sale, and agency commission took the largest share of the margin it lost since 2022. The plan, Own the guest, funds three projects \u2014 book direct, check in fast, price right \u2014 and holds most of the budget in reserve, because every other project loses value by 2032. Every rule-compliant set of projects was valued, each option is shown with its cost, value and payback, and each project left out says why it waits.",
      use: "Capital allocation and investment cases where a board needs the recommendation, the alternatives, and the reason money is not spent.",
      tags: [
        "Power BI",
        "Deneb",
        "DAX",
        "Investment Analysis",
        "Scenario Analysis",
        "Data Storytelling",
        "Accessibility"
      ],
      signals: [
        { v: "$9.4M of $60M", k: "Three projects funded, the rest held in reserve" },
        { v: "456 plans", k: "Every set that meets the rules, valued to 2032" },
        { v: "Dec 2030", k: "When the plan earns back its cost, expected case" }
      ],
      note: "Power BI Dataviz World Champs 2027 \u2014 Round 1, Pillow & Key Group investment challenge. Provided dataset only.",
      url: "https://app.powerbi.com/view?r=eyJrIjoiODJhM2JhNzItOTJlZS00NGE2LTljY2UtNWIxZjk3YTZkZjVjIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "teduh-opex-pack",
      category: "Analytic Dashboard",
      domain: "FP&A & Cost Control",
      no: "22",
      kind: "report",
      title: "Opex Variance and Forecast Pack \u2014 Teduh Samudera Energy",
      meta: "4 pages \u00b7 import model \u00b7 backtested forecast",
      image: "img/teduh-opex.jpg",
      desc: "A finance leader needs three answers from the cost base: are we over budget, which cost centre explains it, and where does next year land. This pack gives them in four pages whose titles are the findings. Opex runs 3.0% over budget year to date, and almost all of the gap sits in one cost centre: unplanned maintenance at the Teduh Selatan field. The forecast is tested before it is believed: a damped-trend model was scored against a plain seasonal baseline on ten held-out months, the model lost, and the baseline ships. The range, and the limits of that range, are published beside the number.",
      use: "Finance and asset teams that want a variance pack they can rebuild and audit, and anyone weighing a statistical forecast against a simple baseline before putting it in front of a CFO.",
      tags: ["Power BI", "PBIP", "DAX", "DAX User-Defined Functions", "Forecasting", "Backtesting", "Variance Analysis", "FP&A", "Oil & Gas", "Python"],
      signals: [
        { v: "RM 41.5 m", k: "Opex over budget year to date (3.0%); RM 40.1 m of it in one cost centre" },
        { v: "RM 1,916 m", k: "FY2027 forecast by asset and cost type, with a P10 to P90 range" },
        { v: "16 / 16", k: "Relationships with no orphan keys; every page captured in Desktop" }
      ],
      guide: "https://biventure2025.github.io/teduh-samudera-opex-pack-pbi/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/teduh-samudera-opex-pack-pbi",
      note: "Synthetic data, fixed seed, January 2024 to October 2026; Teduh Samudera Energy is fictional and no figure represents a real company or cost. Published as source files, not a live report: the generator, the forecast and backtest, the model, the report and a rebuild guide, with the limits named: the forecast range covered 5 of 10 test months, and the statistical model did not beat the seasonal baseline."
    },
    {
      id: "rimbun-credit-terms-app",
      category: "AI & Automation",
      domain: "Credit Control",
      no: "23",
      kind: "report",
      title: "Credit Term Requests \u2014 Rimbun Niaga",
      meta: "Power Apps \u00b7 Power Automate \u00b7 SharePoint \u00b7 Approvals",
      image: "img/rimbun-credit-terms.jpg",
      desc: "Sales asks for a longer credit term for one customer, and someone has to decide. This app works out who: the credit controller for a small, clean request, the finance manager when the new term is far above the customer's standard term, the order pushes exposure over the credit limit or RM 250,000, anything is 60 days overdue, or the customer is grade D or E. The requester sees who will decide, and why, before pressing Send. The decision is made in Approvals, written back to the request and the customer with a review date, and the requester follows it on a phone. The rule is written three times, as a Python oracle, in the app and in the flow, and all three agree on 18 test cases.",
      use: "Finance and credit teams that want a light approval workflow on Microsoft 365 they can install and change, and anyone who needs an app's promise and a flow's decision to provably match.",
      tags: ["Power Apps", "Power Automate", "SharePoint", "Approvals", "Power Fx", "Canvas Apps", "Credit Control", "Python"],
      signals: [
        { v: "18 / 18", k: "Rule test cases on which the oracle, the app and the flow agree" },
        { v: "9 runs", k: "Live flow runs on the sample, each routed as planned, approve and reject written back" },
        { v: "0 errors", k: "Cross-tenant check on the solution file you import" }
      ],
      guide: "https://biventure2025.github.io/rimbun-niaga-credit-terms-app/docs/guide.html",
      guideTxt: "Rebuild guide \u2197",
      repo: "https://github.com/BIVenture2025/rimbun-niaga-credit-terms-app",
      note: "Synthetic data from a seeded generator; Rimbun Niaga is fictional. Published as an installable solution and source, not a live app: lists, app, flow, the rule oracle and a rebuild guide, with the limits named: self-approval is not blocked, counts are capped at 500 rows, and the install was not rehearsed in a second environment."
    },
    {
      id: "sinar-lembah-grid-forecast",
      category: "Data Platform",
      domain: "Grid Operations & Demand Forecasting",
      no: "24",
      kind: "report",
      title: "Grid Demand Forecast and Meter Watch — Sinar Lembah Grid",
      meta: "Microsoft Fabric · Eventhouse · KQL · Lakehouse · Notebooks · Direct Lake",
      image: "img/sinar-lembah-grid.jpg",
      desc: "An electricity distributor's 48 feeders report demand every hour. Each hourly batch lands in an Eventhouse, where KQL update policies score every reading against the feeder's usual load for that hour and day type and raise an alert when it is far off or stuck. Planned load transfers in the switching log explain an alert instead of escalating it. Notebooks build the Gold tables and train a day-ahead forecast that has to beat \"same hour last week\" with a 95% interval above zero, or the benchmark is used instead. A pipeline runs it all with a verdict gate after each step, and a Direct Lake report shows tomorrow hour by hour, with a range, beside the alerts.",
      use: "Utilities and operations teams that want near-real-time anomaly alerts and a forecast they can check in one Fabric workspace, and anyone who needs a Fabric estate that rebuilds from Git into an empty workspace.",
      tags: [
        "Microsoft Fabric",
        "Eventhouse",
        "KQL",
        "Lakehouse",
        "Fabric ML",
        "Direct Lake",
        "Data Pipelines",
        "Python"
      ],
      signals: [
        {
          v: "15 / 16",
          k: "Planted meter faults caught by the detector, with 0 alerts in 8 control windows"
        },
        {
          v: "2.65 pts",
          k: "Forecast error gain over same hour last week, 95% interval 1.81 to 3.56"
        },
        {
          v: "9 / 9",
          k: "Items rebuilt from Git into an empty workspace, with the same totals as the original"
        }
      ],
      guide: "https://biventure2025.github.io/sinar-lembah-grid-forecast/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/sinar-lembah-grid-forecast",
      note: "Synthetic data from a seeded generator; Sinar Lembah Grid is fictional. Published as a Fabric Git-format repository and a rebuild guide, not a live workspace, with the limits named: the forecast range held 72% of hours against an 80% target, the detector missed one weak drop, and there is no live meter feed."
    },
    {
      id: "teduh-capex-afe-desk",
      category: "Operations Loop",
      domain: "Capital Projects & Approvals",
      no: "25",
      kind: "report",
      title: "Capex AFE Desk — Teduh Samudera Energy",
      meta: "Power Apps · Code apps · Power Automate · Dataverse · Microsoft Fabric · Direct Lake",
      image: "img/teduh-capex-afe.jpg",
      desc: "A project engineer raises an AFE (authority for expenditure) in a canvas app, with the estimate by cost element and by year. One flow routes it: the finance controller checks it, then the approver the limits of authority name for its size decides in Approvals. Each night a Copy job lands the AFEs in a Lakehouse, notebooks join them to the ERP's purchase orders and GL actuals and work out committed cost and estimate at completion, and a second Copy job upserts the result back to Dataverse. A React code app shows spend against approval, and when an AFE heads more than 10% over, the engineer raises a supplementary AFE from the flag. A Direct Lake report gives the capex controller the scoreboard, the watchlist and approval times by tier.",
      use: "Capital project and finance teams in oil and gas or utilities that approve spend by limits of authority, and anyone who needs a working round trip between Power Platform and Fabric.",
      tags: [
        "Power Apps",
        "Code apps",
        "Power Automate",
        "Dataverse",
        "Microsoft Fabric",
        "Copy job",
        "Direct Lake",
        "Python"
      ],
      signals: [
        {
          v: "57 / 57",
          k: "AFE families where Gold equals the independent oracle"
        },
        {
          v: "18 / 18",
          k: "LOA test amounts routed the same in Python, Power Fx and the flow"
        },
        {
          v: "4 → 3",
          k: "AFEs flagged over 110%, after a supplement ran live through both approvals and one nightly run"
        }
      ],
      guide: "https://biventure2025.github.io/teduh-capex-afe-desk/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/teduh-capex-afe-desk",
      note: "Synthetic data from a seeded generator; Teduh Samudera Energy is fictional. Published as a repository and a rebuild guide, not a live tenant, with the limits named: AFE numbers are given by the app rather than the flow, the detail page uses a slicer rather than drill-through, and spend is as at the last nightly run."
    },
    {
      id: "wc2027-first-light",
      category: "Analytic Dashboard",
      domain: "Data Storytelling",
      no: "26",
      kind: "powerbi",
      title: "First Light — Where to Look for a Second Earth",
      meta: "4 pages · 4 tooltip cards",
      award: "World Champs 2027 · Round 2",
      image: "img/first-light.jpg",
      desc: "Is there another Earth out there? Not yet. But for the first time, we know where to look. Four pages for a fictional Second Earth Selection Board: why it matters, how 6,470 known worlds were found, a written rule for what Earth-like means, and a shortlist ranked on how like home, how sure and how near each world is.",
      use: "Any shortlist a board has to defend: a stated rule, a ranking that holds when the priorities change, and an honest count of what is not known.",
      tags: ["Power BI", "DAX", "Data Storytelling", "Uncertainty", "Missing Data", "Accessibility"],
      signals: [
        { v: "6,470", k: "Known worlds beyond our solar system. None is a second Earth yet" },
        { v: "21", k: "Pass the rule: rocky size and warm enough for liquid water" },
        { v: "4 of 21", k: "Stay in the top 7 whatever the Board puts first" }
      ],
      note: "Power BI Dataviz World Champs 2027 — Round 2, Find Us a Second Earth. NASA Exoplanet Archive data frozen 15 Nov 2026, as provided by the contest. Built-in visuals only.",
      community: "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/first-light--power-bi-dataviz-world-championships-2027-r2/5455264",
      url: "https://app.powerbi.com/view?r=eyJrIjoiYjc5NTU4ZTAtMWM0Yi00ZjhkLTkzYmYtYzlkZWY4ZmU2YjU2IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9"
    },
    {
      id: "teduh-cash-pack",
      category: "Analytic Dashboard",
      domain: "Treasury & Liquidity",
      no: "27",
      kind: "report",
      title: "13-Week Cash and Liquidity Pack — Teduh Samudera Energy",
      meta: "5 pages · import model · 47 weekly forecast snapshots",
      image: "img/teduh-cash.jpg",
      desc: "A CFO needs four answers every Friday: how much cash and headroom there is, whether any of the next 13 weeks falls below the minimum cash buffer and what RC draw would cover it, how far to trust the forecast, and which partner is late on cash calls. This pack answers them in five pages whose titles are computed from the data. Cash stays above the RM 150 m buffer in 12 of 13 weeks; a RM 23.6 m draw on the revolving credit covers the one week that does not. The accuracy page shows the forecast's weak spot honestly: capex is right in total but a week early, which bias alone cannot see. A slicer replays the pack as of any earlier Friday.",
      use: "Treasury and finance teams that run a weekly 13-week cash forecast, and joint-venture operators that need cash calls, headroom and forecast accuracy on one page.",
      tags: ["Power BI", "PBIP", "DAX", "DAX User-Defined Functions", "Treasury", "Cash Forecasting", "Liquidity", "Forecast Accuracy", "Oil & Gas", "Python"],
      signals: [
        { v: "RM 23.6 m", k: "RC draw that covers the one forecast week below the RM 150 m buffer" },
        { v: "14 / 14", k: "Headline figures equal to an independent recount from the raw data" },
        { v: "99 / 99", k: "Weeks where opening + receipts − payments = the bank balances" }
      ],
      guide: "https://biventure2025.github.io/teduh-samudera-cash-pack-pbi/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/teduh-samudera-cash-pack-pbi",
      note: "Synthetic data, fixed seed, January 2025 to November 2026; Teduh Samudera Energy and its partners are fictional and no figure represents a real company, bank or person. Published as source files, not a live report: the generator, an independent recount, the model, the report and a rebuild guide, with the limits named: titles state what the data shows rather than its cause, and forecast timing is shown by a chart, not a measure."
    },
    {
      id: "centre-visit-loop",
      category: "Operations Loop",
      domain: "Field Visits & Action Follow-up",
      no: "28",
      kind: "loop",
      title: "Centre Visit Loop — Sarang Riang Early Years",
      meta: "Power Apps · Power Automate · Dataverse · Microsoft Fabric · Power BI",
      loop: {
        centre: ["Centre visit loop", "Each visit starts from the last one"],
        steps: [
          { t: "Plan",   s: "The day's visits, ranked" },
          { t: "Visit",  s: "Check in on the phone" },
          { t: "Survey", s: "Two steps, live score" },
          { t: "Act",    s: "An owner and a due date" },
          { t: "Verify", s: "Did the fix hold?" },
          { t: "Score",  s: "Every night, in Fabric" }
        ]
      },
      desc: "A post-visit survey on its own only describes problems. Here the survey is one step in a loop. A programme coach opens a phone app, sees which early-education centres to visit today and why, checks in and files the survey. A flow turns each problem into an action with an owner and a due date, and chases the late ones. The next visit checks whether the fix held. Every night Fabric scores all 64 centres and writes the visit priority back to the app, and a nine-page Power BI report shows coverage, centre health, open actions and what coaches say would help.",
      use: "Any group whose head office visits its sites: schools and childcare, retail, franchises, clinics, facilities. It replaces a visit form that nobody follows up.",
      tags: ["Power Apps", "Power Automate", "Dataverse", "Microsoft Fabric", "Copy job", "Direct Lake", "Power BI", "MLflow", "Python"],
      signals: [
        { v: "13 / 13", k: "Nights the whole chain ran by itself, 14 to 26 December 2026" },
        { v: "29 / 29", k: "Headline figures in the model equal to an independent recount from the raw data" },
        { v: "0.505", k: "Risk model's score on unseen data (AUC). Too weak to use, so a plain rule sets the priority" }
      ],
      guide: "https://biventure2025.github.io/centre-visit-loop/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/centre-visit-loop",
      note: "Synthetic data from a seeded generator; Sarang Riang Early Years is fictional and there are no child or parent records. Published as a repository and a rebuild guide, not a live report, because the report uses row-level security. The limits are named: photo and location at check-in are built but not yet tested on a real phone."
    },
    {
      id: "room-ready",
      category: "Operations Loop",
      domain: "Hotel Operations & Room Maintenance",
      no: "29",
      kind: "powerbi",
      title: "Room Ready — Tujuh Serai Hotels",
      meta: "Power Apps · Power Automate · SharePoint · Power BI · Copilot Studio",
      image: "img/room-ready.jpg",
      url: "https://app.powerbi.com/view?r=eyJrIjoiNmRhNzU0NWMtMDA0MC00M2ZmLTkzN2QtMTRmY2MzOGU3YzVhIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "A blocked hotel room is easy to overprice. Here the usual estimate says blocked rooms cost RM625,555 in two years, but a hotel with a blocked room was full on only 47 nights, so the lost sales were RM51,851. A room attendant reports a fault on a phone in three taps, in English or Malay. A technician fixes it and a supervisor releases the room for sale. A seven-page Power BI report then shows what blocked rooms cost, where the time goes, which rooms break again, and which coming nights are quiet enough for planned work.",
      use: "Hotels, serviced apartments, student housing, clinics: anywhere a room that is out of use costs money, and someone has to decide when to repair it.",
      tags: ["Power Apps", "Power Automate", "SharePoint", "Power BI", "DAX", "DAX User-Defined Functions", "Copilot Studio", "Bilingual App", "Python"],
      signals: [
        { v: "RM51,851", k: "Lost sales from blocked rooms in two years. The usual estimate says RM625,555" },
        { v: "89 / 89", k: "Figures in the published model equal to an independent recount from the raw data" },
        { v: "0", k: "Premium licences needed: SharePoint lists and standard connectors only" }
      ],
      guide: "https://biventure2025.github.io/room-ready/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/room-ready",
      note: "Synthetic data, fixed seed, January 2025 to December 2026; Tujuh Serai Hotels is fictional and there are no guest names. The report is live, the app is published as source with a rebuild guide, and the limits are named: the app has been used on one Android phone, not on an iPhone, and the Malay wording has not been read by a hotel worker."
    },
    {
      id: "klang-valley-rail-watch",
      category: "Data Platform",
      domain: "Public Transport & Forecasting",
      no: "30",
      kind: "powerbi",
      title: "Klang Valley Rail Watch — What a New Line Changed",
      meta: "Microsoft Fabric · Python · Direct Lake · Power BI · Power Automate",
      image: "img/klang-valley-rail-watch.jpg",
      embedTxt: "Power BI report · data to 25 December 2026",
      url: "https://app.powerbi.com/view?r=eyJrIjoiM2MxYzNmYTEtZDdkNi00NjMzLTljNzAtZGRjYmI1NjUyZTQ0IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Real open data: every station-to-station trip on Kuala Lumpur's LRT, MRT and Monorail since January 2023. A daily load on Microsoft Fabric checks each file against the publisher's own totals, forecasts entries per station for 14 days and flags the days that did not fit. The report also asks what the Shah Alam Line changed. The two stations linked to it gained 8,855 entries a working day, while nearby stations fell 4,230 below expected. That is a comparison, not proof of cause. Six pages, data to 25 December 2026.",
      use: "Transport operators, city planners, retail and property teams near stations: anyone who has to say what a new service changed, and plan for the next two weeks.",
      tags: ["Microsoft Fabric", "Lakehouse", "Data Pipelines", "Direct Lake", "Python", "Forecasting", "Power BI", "DAX", "DAX User-Defined Functions", "Power Automate", "Open Data"],
      signals: [
        { v: "796.8M", k: "Trips loaded. Every station pair adds up to the publisher's own totals" },
        { v: "6.3%", k: "Average forecast miss per station and day. Repeating last week's same weekday misses by 8.9%" },
        { v: "25 / 25", k: "Figures in the model equal to a separate SQL count from the raw files" }
      ],
      guide: "https://biventure2025.github.io/klang-valley-rail-watch/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/klang-valley-rail-watch",
      note: "Data: data.gov.my, CC BY 4.0. Independent analysis, no link with Prasarana, Rapid KL or the Government of Malaysia. The public report is a snapshot to 25 December 2026 and does not update; the daily load runs in a private workspace. The limits are named: events are typed in by hand, and the forecast range held 74% of days in tests, not the 80% it was built for."
    },
    {
      id: "inspect-or-ship",
      category: "Analytic Dashboard",
      domain: "Manufacturing & Quality",
      no: "31",
      kind: "powerbi",
      title: "Inspect or Ship — Weekend Project 1 of 10",
      meta: "Power BI · DAX functions · Python",
      image: "img/inspect-or-ship.jpg",
      embedTxt: "Power BI report · real data, example costs",
      url: "https://app.powerbi.com/view?r=eyJrIjoiM2ZjM2EyNzktOThiZi00MmZhLWJjYTYtOGJiMzQ3ZjRkMTViIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Real data from a chip line: 1,567 units, 590 sensor readings each, and 104 failures at the line test. Which units should the plant inspect? The report prices four choices: inspect all, ship all, a one-line rule, and the best of five machine learning models. At RM 50 an inspection and RM 1,000 a missed failure, the rule saves 23% and the model 21%, too close to call. The rule pays only when a missed failure costs roughly 12 to 32 inspections. Set your own two costs and every figure is worked out again. Six pages.",
      use:  "Quality managers, plant controllers and operations heads on any line with an end-of-line test: anyone who has to decide how much to inspect, and what a miss costs.",
      tags: ["Power BI", "DAX", "DAX User-Defined Functions", "Python", "Machine Learning", "Cost of Quality", "Manufacturing", "Open Data"],
      signals: [
        { v: "23% / 21%", k: "Saved by a one-line rule and by the best of five models, against inspecting every unit" },
        { v: "0.63, not 0.74", k: "Best model score in the order a factory lives it, against past and future mixed" },
        { v: "206 / 206", k: "Figures in the published model equal to a separate count from the raw files" }
      ],
      guide: "https://biventure2025.github.io/inspect-or-ship/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/inspect-or-ship",
      note: "Data: M. McCann and A. Johnston, SECOM, UCI Machine Learning Repository, CC BY 4.0. The ringgit costs are examples, not the factory's. The limits are named: one line, three months in 2008, 68 failures in the comparison, and an inspection is assumed to find every failure."
    },
    {
      id: "pay-floor",
      category: "Analytic Dashboard",
      domain: "HR & Payroll",
      no: "32",
      kind: "powerbi",
      title: "Pay Floor — Weekend Project 2 of 10",
      meta: "Power BI · live public data · Python",
      image: "img/pay-floor.jpg",
      embedTxt: "Power BI report · made-up payroll, real wages",
      url: "https://app.powerbi.com/view?r=eyJrIjoiODZiY2RjZWUtZjI0NS00N2FkLTg0MDgtMjdhNmRkNjBiNTY5IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Malaysia's minimum wage was announced to rise from RM1,700 to RM2,000 a month in June 2027. What would that cost a factory of 1,200 people? The report prices the rise person by person: pay, overtime, bonus and the employer's contributions. In this example the bill is RM2.15M a year, 4.2% of payroll, and 595 people end up on the same lowest pay, against 101 today. Keeping half of the pay gap costs RM2.63M. One page reads real Malaysian wages and shows what changed after the 2025 rise. Move three sliders and every figure is worked out again. Five pages.",
      use:  "HR, payroll and finance managers in any company with people near the minimum wage: anyone who has to price a rise and decide what happens to the pay of the people just above it.",
      tags: ["Power BI", "DAX", "DAX User-Defined Functions", "Power Query", "Python", "HR Analytics", "Payroll", "Manufacturing", "Open Data"],
      signals: [
        { v: "RM17, not RM12", k: "What RM1 more of monthly pay costs a year, once overtime, bonus and contributions follow" },
        { v: "101 to 595", k: "People on the lowest pay, today and after the floor alone" },
        { v: "263 / 263", k: "Figures in the published model equal to a separate count in Python" }
      ],
      guide: "https://biventure2025.github.io/pay-floor/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/pay-floor",
      note: "Data: Department of Statistics Malaysia, OpenDOSM, formal sector wages, CC BY 4.0. The factory and its payroll are made up. The new rate was announced in Budget 2027 and was not yet gazetted on 27 December 2026. The limits are named: one invented factory, a one-month bonus, nobody leaves, and the wage page compares two years, so it does not prove what caused the change."
    },
    {
      id: "full-power",
      category: "Analytic Dashboard",
      domain: "Energy & Manufacturing",
      no: "33",
      kind: "powerbi",
      title: "Full Power — Weekend Project 3 of 10",
      meta: "Microsoft Fabric · Power BI · Python",
      image: "img/full-power.jpg",
      embedTxt: "Power BI report · real readings, example rates",
      url: "https://app.powerbi.com/view?r=eyJrIjoiZGQ3NGFiYmQtNjEyOC00YzZkLTk0ODQtY2QwNTY2MmJjNzBlIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "How often does a factory need its full power? Real readings of a steel plant in South Korea, every 15 minutes of 2018: it is near its highest power for 79 hours a year and almost idle for 60% of the time. What if it had a power limit? Fifteen limits were played through the year in Microsoft Fabric, half hour by half hour. At 450 kW the highest power is 23% lower, and 0.4% of the energy has to wait, usually for 30 minutes. What that is worth depends on the rates: set your own with two sliders. Four pages.",
      use:  "Plant, energy and finance managers on a tariff with a charge for the highest demand: anyone who wants to know what runs at the same time, and what would happen if it did not.",
      tags: ["Microsoft Fabric", "Lakehouse", "Fabric Notebook", "Data Pipeline", "PySpark", "Power BI", "DAX", "DAX User-Defined Functions", "Python", "Energy", "Manufacturing", "Open Data"],
      signals: [
        { v: "79 hours", k: "A year at or above 80% of the highest power" },
        { v: "0.4%", k: "Of the energy waits when the limit is 23% below the top" },
        { v: "497 / 497", k: "Figures in the published model equal to a separate count from the raw file" }
      ],
      guide: "https://biventure2025.github.io/full-power/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/full-power",
      note: "Data: V E, Shin and Cho, Steel Industry Energy Consumption, UCI Machine Learning Repository, CC BY 4.0. An independent exercise, no link with the plant's owner. The limits are named: one plant, one year, and the test assumes that all work can wait. The rates are examples; in Malaysia a plant of this size may be on low voltage, with no charge per kW. The public report uses a copy of the Fabric results."
    },
    {
      id: "no-rest",
      category: "Analytic Dashboard",
      domain: "Manufacturing & Maintenance",
      no: "34",
      kind: "powerbi",
      title: "No Rest — Weekend Project 4 of 10",
      meta: "Microsoft Fabric Real-Time Intelligence · Power BI · KQL",
      image: "img/no-rest.jpg",
      embedTxt: "Power BI report · 1.5 million real readings",
      url: "https://app.powerbi.com/view?r=eyJrIjoiYzA1YmUzYzUtODZiNy00NjZmLTgwNzAtMTZjZDBlOGFiYzM2IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Can we see a compressor fail in time? A healthy one works about two minutes, then rests. With an air leak it cannot rest: up to 30 hours in one go. The readings are real, 1.5 million from the compressor of a metro train in Porto, 2020. One rule in Microsoft Fabric counts the minutes without a rest and sends an email after 15. It finds all four reported leaks, one of them 2 hours 40 minutes before the train's own warning. It also goes off 26 other times, and no report explains them. Move the limit yourself. Four pages.",
      use:  "Maintenance and plant teams who want a first live alert from a machine they already measure: one rule everybody can check, before any trained model.",
      tags: ["Microsoft Fabric", "Real-Time Intelligence", "Eventstream", "Eventhouse", "KQL", "Activator", "Power BI", "DAX", "DAX User-Defined Functions", "Python", "Predictive Maintenance", "Manufacturing", "Open Data"],
      signals: [
        { v: "4 of 4", k: "Reported air leaks found with an alert after 15 minutes" },
        { v: "72 seconds", k: "From the reading to the email, in a replay of recorded readings" },
        { v: "902 / 902", k: "Figures in the published model equal to a separate count from the raw file" }
      ],
      guide: "https://biventure2025.github.io/no-rest/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/no-rest",
      note: "Data: Davari, Veloso, Ribeiro and Gama, MetroPT-3, UCI Machine Learning Repository, CC BY 4.0. An independent exercise, no link with the metro operator. The limits are named: one compressor on one train, not a factory machine, and four reported leaks. The rule sees a leak minutes after it starts, not days before. The alert was tested with replayed readings. The public report uses a copy of the Fabric results."
    },
    {
      id: "hazard-in-a-minute",
      category: "Operations Loop",
      domain: "Workplace Safety",
      no: "35",
      kind: "powerbi",
      title: "Hazard in a Minute — Weekend Project 5 of 10",
      meta: "Power Apps · SharePoint · Power BI",
      image: "img/hazard-in-a-minute.jpg",
      embedTxt: "Power BI report · made-up factory, 140 reports",
      url: "https://app.powerbi.com/view?r=eyJrIjoiMGIxYzI0NjgtYjdjYi00MWQxLTg5ZDAtOGY3MzE5YmU4ODk1IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Can a worker report a hazard in one minute? A small phone app in Power Apps: five taps and a photo, in English or Bahasa Melayu, with no form. The app times itself, and my own run on a phone took 58 seconds. It promises when somebody will answer, sooner when the harm could be worse, and the worker sees the answer in the same app. The safety lead rates the risk, picks who fixes it and by when. The list lives in SharePoint. The Power BI report shows what is open today, worst first, and whether the promises were kept. Three pages.",
      use:  "Safety and plant teams who still collect hazards on paper or in chat groups, and want a first working app on tools they may already have.",
      tags: ["Power Apps", "Canvas App", "Responsive Layout", "SharePoint", "Power Fx", "Power BI", "DAX", "DAX User-Defined Functions", "Bilingual App", "Workplace Safety", "Manufacturing", "Python"],
      signals: [
        { v: "58 seconds", k: "One real report on my phone, from the first tap to Sent, with a photo" },
        { v: "25 of 25", k: "Risk cases the app rates correctly, tested by a screen inside the app" },
        { v: "421 / 421", k: "Figures in the published model equal to a separate count from the list" }
      ],
      guide: "https://biventure2025.github.io/hazard-in-a-minute/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/hazard-in-a-minute",
      note: "The app is real. The factory, the people and the 140 reports are made up, so the figures in the report say nothing about any real workplace. The limits are named: no factory has used it, it needs a signal and a Microsoft 365 account for each worker, it is not anonymous, and it sends no message. The answer times are my choice. Risk levels follow the 2008 HIRARC guideline of the Department of Occupational Safety and Health Malaysia; no link with the department."
    },
    {
      id: "paid-twice",
      category: "Operations Loop",
      domain: "Accounts Payable",
      no: "36",
      kind: "powerbi",
      title: "Paid Twice — Weekend Project 6 of 10",
      meta: "Power Automate · SharePoint · Power BI",
      image: "img/paid-twice.jpg",
      embedTxt: "Power BI report · made-up invoices, real payments",
      url: "https://app.powerbi.com/view?r=eyJrIjoiMmM5OTIzZDEtZjU3Ni00OGMwLTgxNTYtZTZhNmFhMDBmMmJlIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Did we pay this supplier twice? The same invoice number is easy to catch. 2O26/0117 with a letter O is not. A flow in Power Automate compares each new invoice with the earlier ones: amount, bank account and a cleaned number. If all three match, it puts the invoice on hold and asks a person, with both invoices side by side. It never pays anything. The report shows what each check costs in questions: 232 for the amount alone, 25 for the three together. In 9,141 real payments of a UK council, about one in five repeats a supplier and an amount within 60 days, so the amount alone cannot be the check. Three pages.",
      use:  "Accounts payable teams whose finance system stops only an identical invoice number, and who want one more question before the money leaves.",
      tags: ["Power Automate", "Approvals", "SharePoint", "Power Platform Solution", "Power BI", "DAX", "DAX User-Defined Functions", "Accounts Payable", "Duplicate Payments", "Internal Controls", "Python", "Open Data"],
      signals: [
        { v: "25, not 232", k: "Questions to a person for 1,220 made-up invoices, with the three things together" },
        { v: "27 seconds", k: "From the invoice to the question, in one real run; answered on a phone" },
        { v: "218 / 218", k: "Figures in the published model equal to a separate count from the files" }
      ],
      guide: "https://biventure2025.github.io/paid-twice/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/paid-twice",
      note: "The flow is real. The factory, the suppliers and the invoices are made up, and I hid the 20 doubles myself: finding 18 of them proves little. Two are missed because the amount changed too. Real payments: Cheshire West and Chester Council, April to June 2026, Open Government Licence. A repeat is not an error, and there is no link with the council."
    },
    {
      id: "carbon-paper",
      category: "Operations Loop",
      domain: "Carbon and Trade",
      no: "37",
      kind: "powerbi",
      title: "Carbon Paper — Weekend Project 7 of 10",
      meta: "Fabric · Power Apps · Power Automate · Power BI",
      image: "img/carbon-paper.jpg",
      embedTxt: "Power BI report · real EU rule, made-up shipments",
      url: "https://app.powerbi.com/view?r=eyJrIjoiMDgyNDBiMzYtYzBkYy00NDg5LThmYTctOTdhMWUwNmMwYzYxIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "What will our carbon cost at Europe's border? Since 2026 a buyer in Europe pays for the carbon in the steel and aluminium he brings in. When nothing is proven, the EU uses its own number: €325 for a tonne of bolts from Malaysia. A letter from the mill can bring it to €83. A small app shows what one letter is worth, a flow asks a person to check it, and Fabric reads the EU's 122 tables and prices every shipment again. The report shows the bill, and which mill to ask next. Four pages.",
      use:  "Exporters and their buyers who need a first estimate for CBAM, and a short list of which mills to ask for a proven number.",
      tags: ["Microsoft Fabric", "Copy Job", "Notebooks", "Lakehouse", "Power Apps", "Canvas App", "Power Automate", "Approvals", "SharePoint", "Power BI", "DAX", "DAX User-Defined Functions", "CBAM", "Python", "Open Data"],
      signals: [
        { v: "€325 to €83", k: "One tonne of bolts from Malaysia, nothing proven against a proven number of 2.25" },
        { v: "10,910", k: "EU values in 122 tables, read again on every run" },
        { v: "441 / 441", k: "Figures in the published model equal to a separate count from the EU's own files" }
      ],
      guide: "https://biventure2025.github.io/carbon-paper/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/carbon-paper",
      note: "The EU values, benchmarks, prices and the rule are real. The factory, the mills, their letters and the 180 shipments are made up. An estimate for goods of 2026, not an EU declaration and not customs advice. The EU's numbers are for goods without proof and say nothing about how a plant really works. A carbon price already paid at the origin is not in here. Source: European Commission, CC BY 4.0; no link with the Commission."
    },
    {
      id: "just-ask",
      category: "Operations Loop",
      domain: "Shop Floor and Safety",
      no: "38",
      kind: "powerbi",
      title: "Just Ask — Weekend Project 8 of 10",
      meta: "Copilot Studio · Power Automate · SharePoint · Power BI",
      image: "img/just-ask.jpg",
      embedTxt: "Power BI report · real answers, made-up factory",
      url: "https://app.powerbi.com/view?r=eyJrIjoiYTE1Y2ExZjQtZTQ3MS00OWNkLWFjNGQtYzVmMWU2Njg3ZWU4IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Can the factory floor just ask? Two versions of an assistant got the same 30 questions, with the right answers written down first. The first had the safety leaflets, the lists and a simple instruction. The second had to name its leaflet, count with a flow, or say that it does not know. The scores were almost the same: 23 and 24 right. But the first one said 0 slip hazards where the list had 52, and the second kept back the leaflet's guide for lifting. Every answer is in the report, word for word. Four pages.",
      use:  "Teams who want to try an assistant on their own procedures, and need a small, fair test before anyone relies on it.",
      tags: ["Copilot Studio", "AI Assistant", "Agent Testing", "Power Automate", "Agent Flow", "SharePoint", "Power BI", "DAX", "DAX User-Defined Functions", "Workplace Safety", "Python"],
      signals: [
        { v: "4 and 1", k: "Wrong answers of 30, simple instruction against strict rules" },
        { v: "0 instead of 52", k: "Slip hazards, from the version that searched the list instead of counting with a flow" },
        { v: "359 / 359", k: "Figures in the published model equal to a separate count from the raw answers" }
      ],
      guide: "https://biventure2025.github.io/just-ask/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/just-ask",
      note: "The assistants, the flow and all 88 answers are real. The factory, its lists and the questions are made up, and I gave the marks myself with a rule written before the test. A small test on one evening: another day can go differently. The assistants stayed in the test window. The leaflets are from the UK's Health and Safety Executive, Open Government Licence v3.0; they are not Malaysian rules, this is not safety advice, and there is no link with HSE."
    },
    {
      id: "eight-oclock",
      category: "Operations Loop",
      domain: "Shop Floor and Safety",
      no: "39",
      kind: "powerbi",
      title: "Eight O'Clock — Weekend Project 9 of 10",
      meta: "Microsoft Fabric · Power BI · Power Automate",
      image: "img/eight-oclock.jpg",
      embedTxt: "Power BI report · public data on a made-up calendar",
      url: "https://app.powerbi.com/view?r=eyJrIjoiZjg4MWY0NmUtOWU0Ny00MjIwLTg1ODMtOGUxNzE3ZjYyM2EwIiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "What needs my attention today? Eight reports can each show something in red. A Fabric notebook asks every red light one question, by when must somebody act, and plays a quarter morning by morning. Of 989 red lights, 133 needed somebody before the next morning, and on 19 of 91 mornings nothing did. Power Automate asks the report for the first three and sends them in one email. The report also shows what a morning page misses: 37 things could not wait, and only 7 of them were still open at eight. Four pages.",
      use:  "Managers who open several dashboards every morning and want to know which one needs them first.",
      tags: ["Microsoft Fabric", "PySpark Notebook", "Lakehouse", "Power BI", "DAX", "DAX User-Defined Functions", "What-If Slider", "Power Automate", "Alert Design", "Operations", "Python"],
      signals: [
        { v: "133 of 989", k: "Red lights that needed somebody before the next morning, about one in seven" },
        { v: "19 of 91", k: "Mornings on which nothing needed anybody" },
        { v: "670 / 670", k: "Figures in the published model equal to a separate count from the raw files" }
      ],
      guide: "https://biventure2025.github.io/eight-oclock/docs/guide.html",
      guideTxt: "Rebuild guide ↗",
      repo: "https://github.com/BIVenture2025/eight-oclock",
      note: "The chip, power and compressor files are real, from 2008, 2018 and 2020 and from three different places; I moved them onto one made-up calendar. The factory, the pay list, hazards, invoices and letters are made up. What counts as red and the time to act are my choices: looking three days ahead, 265 things need somebody, not 133. Two test emails were sent, to myself, and nobody has worked with this list. Not safety advice. Data: UCI Machine Learning Repository, CC BY 4.0."
    },
    {
      id: "who-built-this",
      category: "AI & Automation",
      domain: "Design & Delivery",
      no: "40",
      kind: "powerbi",
      title: "Who Built All This? — Weekend Project 10 of 10",
      meta: "Claude · Power BI",
      image: "img/who-built-this.jpg",
      embedTxt: "Power BI report · a real build log",
      url: "https://app.powerbi.com/view?r=eyJrIjoiNjk1YWRhNjQtZTVmZC00NzJmLTljMzgtZTZkZGM1MTJmMTU0IiwidCI6IjQ5MDk0YTAyLTRjNzktNGEyYy1iZDdmLThlZTBmMjgzN2Y0MSJ9",
      desc: "Who built the nine projects before this one? Claude did, in 28 hours, with one night and all my waiting inside. I wrote 40 messages, and 21 of them only said Go. This report reads the build log: 49 faults, and who or what found each one. Counting 3,977 figures twice found two. Looking and clicking found 22. I found two, and one of them changed a whole story: why Malaysian rates for a Korean plant? Every fault is in the report, one by one. Four pages.",
      use:  "Anyone who wants to build with an AI and asks what is left for a person to check. The guide has five short texts to copy: plan, yes, checks, fault log, before public.",
      tags: ["Claude", "AI-Assisted Delivery", "Quality Checks", "Human in the Loop", "Power BI", "DAX", "DAX User-Defined Functions", "Python"],
      signals: [
        { v: "2 of 49", k: "Faults found by counting 3,977 figures twice" },
        { v: "45 of 49", k: "Faults that were not about a number: stories, words, pages, tools, way of working" },
        { v: "171 / 171", k: "Figures in the published model equal to a separate count from the log files" }
      ],
      guide: "https://biventure2025.github.io/who-built-this/docs/guide.html",
      guideTxt: "Guide and templates ↗",
      repo: "https://github.com/BIVenture2025/who-built-this",
      note: "Claude kept the log, sorted its own faults and built this report, so read the list and judge. Faults that nobody saw are not in it. The task record of my PC was written by the machine. The nine projects use public or made-up data and have no real users. I did not measure the full cost, and I do not know how long a person would need, so nothing here says faster or cheaper. No link with Anthropic, the maker of Claude."
    }
  ],

  /* ---------- 4b. ENGINE DIAGRAM ----------
     Concept-level only. Drives the graphic on the Automation Engine card. */
  engineDiagram: {
    title:   "AGENT ARCHITECTURE · BUILT ON CLAUDE",
    caption: "How the agent works — and why it gets better with every project",
    nodes: [
      { id:"k", label:"Knowledge",  sub:"Design references, themes\nand accumulated build rules" },
      { id:"m", label:"Mockup",     sub:"Brainstorm the story, agree\nthe look before anything is built" },
      { id:"b", label:"Build",      sub:"Generate the model and\nreport from proven components" },
      { id:"v", label:"Validate",   sub:"Automated checks until\nthe deliverable is clean" },
      { id:"l", label:"Learn",      sub:"Every failure becomes a rule\nand returns to the knowledge base" }
    ]
  },

  /* ---------- 4b. FABRIC PLATFORM ARCHITECTURE (project 03 placeholder) ---------- */
  /* Project 24 — FP&A close & consolidation. A different shape from the O2C platform: no source
     database to mirror (SAP and BW are frozen, so monthly Excel drops are the only surface), a
     warehouse acting as a control plane underneath the whole run, two semantic models, and a
     writeback loop that returns from the report to the warehouse and into the next consolidation. */
  fpnaDiagram: {
    title: "PLATFORM ARCHITECTURE \u00b7 MICROSOFT FABRIC \u00b7 ONE WORKSPACE",
    caption: "Ten Fabric components, a control plane and a writeback loop \u2014 click through for the step-by-step rebuild guide",
    height: 1010,
    geom: [
      { ly: 84,  y: 98,  h:122, gap:24, ts:22, ss:14.5, t1:36, s1:62, sl:20 },
      { ly: 266, y: 280, h:132, gap:30, ts:23, ss:15.5, t1:36, s1:64, sl:21, iy:298, ih:96 },
      { ly: 458, y: 472, h:118, gap:24, ts:22, ss:14.5, t1:36, s1:62, sl:20 },
      { ly: 636, y: 650, h:124, gap:24, ts:22, ss:14.5, t1:36, s1:62, sl:20 },
      { ly: 820, y: 834, h:110, gap:24, ts:22, ss:14.5, t1:34, s1:60, sl:20 }
    ],
    lanes: [
      { label: "SOURCE \u00b7 NOTHING IN SAP OR BW CHANGED", boxes: [
        { t: "SAP BW extracts", s: ["Monthly Excel drops", "8 feeds \u00b7 no connector, no API", "The only integration surface"], arrow: true },
        { t: "Bronze ingest", s: ["Schema-on-read parser", "5 provenance columns per row", "Late \u00b7 restated \u00b7 drift detected"] },
        { t: "Dataflow Gen2", s: ["The analyst top-side workbook,", "ingested low-code \u2014 the thing", "writeback later replaces"], dashed: true }
      ]},
      { label: "TRANSFORM \u00b7 LAKEHOUSE", container: true, boxes: [
        { t: "Bronze", s: ["As arrived, untouched", "Provenance on every row"], arrow: true },
        { t: "Silver", s: ["Typed \u00b7 translated \u00b7 FX", "8 DQ rules, results persisted"], arrow: true },
        { t: "Gold", s: ["13 tables \u00b7 31 entities", "Consolidated and eliminated"], accent: true }
      ]},
      { label: "SERVE", boxes: [
        { t: "Direct Lake model", s: ["46 measures \u00b7 3 calc groups", "RLS, tested as a 2nd identity"] },
        { t: "Ontology", s: ["Business-semantic layer", "Bound live to Gold"] },
        { t: "Close monitor model", s: ["A second semantic model,", "reading the control plane"] }
      ]},
      { label: "CONSUME \u00b7 AND WRITE BACK", boxes: [
        { t: "Power BI report", s: ["9 pages, live connected", "Commentary and adjustments", "typed on the page itself"], accent: true },
        { t: "User Data Functions", s: ["3 functions \u00b7 49/49 tests", "Closed period, threshold and", "self-approval all refused"] },
        { t: "Activator + dashboard", s: ["5 rules across 2 surfaces", "Fires 2s after a close blocks"] }
      ]},
      { label: "CONTROL PLANE \u00b7 WAREHOUSE \u00b7 UNDER THE WHOLE RUN", boxes: [
        { t: "Arrival control", s: ["Expected feeds vs arrived", "Late and drift flagged"] },
        { t: "Close calendar", s: ["Period status \u2014 the row a", "blocked close writes to"] },
        { t: "Writeback tables", s: ["Commentary \u00b7 adjustments", "Transactional audit trail"] }
      ]}
    ],
    links: [
      /* ingest into the lakehouse */
      { f:[0,1], t:[1,0], y1:220, y2:294, mid:252 },
      { f:[0,2], t:[1,0], y1:220, y2:294, mid:252, dash:true },
      /* Gold is what the serve layer binds to */
      { f:[1,2], t:[2,0], y1:394, y2:468, mid:432 },
      { f:[1,2], t:[2,1], y1:394, y2:468, mid:432 },
      /* serve into consume */
      { f:[2,0], t:[3,0], y1:590, y2:646, mid:618, accent:true },
      { f:[2,2], t:[3,2], y1:590, y2:646, mid:618 },
      /* the report writes back, through the functions, into the warehouse */
      { f:[3,1], t:[4,2], y1:774, y2:830, mid:802, accent:true },
      /* control tables feed the DQ gate, up the left margin */
      /* No label on this one: it would have to sit on top of the Bronze box, and the lane
         heading already says the control plane runs under everything. */
      { f:[4,0], fx:34, t:[1,1], tx:37, y1:889, y2:346, corridor:16, dash:true },
      /* and the loop that matters: warehouse -> next consolidation, up the right margin */
      { f:[4,2], fx:946, t:[1,2], tx:938, y1:889, y2:346, corridor:963, accent:true,
        label:"adjustments flow into the next consolidation", lx:560, ly:962 }
    ]
  },

  meridianDiagram: {
    title: "PLATFORM ARCHITECTURE \u00b7 MICROSOFT FABRIC REAL-TIME INTELLIGENCE \u00b7 ONE WORKSPACE",
    caption: "9.7 million events, a transformation layer with no notebooks in it, and a grading loop that closes sixty days later \u2014 click through for the step-by-step rebuild guide",
    height: 830,
    geom: [
      { ly: 84,  y: 98,  h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 },
      { ly: 262, y: 276, h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 },
      { ly: 440, y: 454, h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 },
      { ly: 618, y: 632, h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 }
    ],
    lanes: [
      { label: "SOURCE \u00b7 SEEDED AND BYTE-REPRODUCIBLE", boxes: [
        { t: "Event generator", s: ["1,500 terminals \u00b7 927 stores", "137 planted episodes \u2014 the answer key"], arrow: true },
        { t: "Backfill notebook", s: ["The one Spark notebook in the build", "9.7m events, each tied to a manifest row"] },
        { t: "Live replay", s: ["Written for an Eventstream never built", "Recorded as a degradation"], dashed: true }
      ]},
      { label: "TRANSFORM \u00b7 EVENTHOUSE \u00b7 NO NOTEBOOKS IN THIS LAYER", boxes: [
        { t: "Raw tables", s: ["As ingested, untouched", "29.2m rows \u00b7 5.3 GB \u2192 1.8 GB"], arrow: true },
        { t: "Update policies", s: ["3 policies \u2014 this is Silver", "6 stream DQ rules, results persisted"], arrow: true },
        { t: "Materialized views", s: ["3 views \u2014 this is Gold, with no Spark", "24 KQL functions alongside them"], accent: true }
      ]},
      { label: "DETECT \u00b7 ON PATTERNS, NOT ON A SCHEDULE", boxes: [
        { t: "Four reflexes", s: ["Card testing \u00b7 terminal compromise", "Terminal dark \u00b7 issuer degradation"], arrow: true },
        { t: "Activator", s: ["Fires end to end into Teams", "Evidence of a firing, not a config"], arrow: true },
        { t: "alerts table", s: ["186 rows, every one of them graded", "Each firing carries its maturity cohort"], accent: true }
      ]},
      { label: "SERVE \u00b7 AND GRADE ITSELF", boxes: [
        { t: "Direct Lake model", s: ["Reads the Eventhouse\u2019s own Delta mirror", "24 measures \u00b7 no Gold notebook beneath"], arrow: true },
        { t: "Report and dashboard", s: ["5 Power BI pages \u00b7 3 real-time pages", "Both generated from files, never drawn"] },
        { t: "Alert grading", s: ["Precision by maturity cohort", "Never blended, never unguarded"], accent: true }
      ]}
    ],
    links: [
      /* the backfill and the unbuilt replay both land in the raw tables */
      { f:[0,1], t:[1,0], y1:202, y2:272, mid:230 },
      { f:[0,2], t:[1,0], y1:202, y2:272, mid:246, dash:true },
      /* Gold is what the detectors read, and what the mirror publishes */
      { f:[1,2], t:[2,0], y1:380, y2:450, mid:415 },
      { f:[1,1], t:[3,0], tx:40, y1:380, y2:684, corridor:18, dash:true },
      /* every alert goes to be marked */
      { f:[2,2], t:[3,2], y1:558, y2:628, mid:593, accent:true },
      /* the loop that matters: the chargebacks come back and score the alerts */
      { f:[3,2], fx:946, t:[2,2], tx:938, y1:706, y2:492, corridor:962, accent:true,
        label:"disputes arrive 30\u201360 days later and grade every alert", lx:520, ly:790 }
    ]
  },

  fabricDiagram: {
    title:   "PLATFORM ARCHITECTURE · MICROSOFT FABRIC · ONE WORKSPACE",
    caption: "Seven Fabric components, one workspace — click through for the nine-step rebuild guide",
    lanes: [
      { label: "SOURCE & INGEST", boxes: [
        { t:"SQL Database", s:["SAP S/4HANA stand-in","~25 tables, real names","VBAK · VBAP · VBRK"], arrow:true },
        { t:"Mirroring", s:["Continuous, into OneLake","Bronze landing","No pipeline required"] },
        { t:"Dataflow Gen2", s:["Reference data that never","lived in SAP","FX rates · sales targets"] },
        { t:"Data Pipeline", s:["Metadata-driven extract","Partial — one verified","Copy activity"], dashed:true }
      ]},
      { label: "TRANSFORM · LAKEHOUSE", container:true, boxes: [
        { t:"Bronze", s:["Mirrored landing, as-is","SAP types untouched"], arrow:true },
        { t:"Silver", s:["18 conformed tables","SCD2 dimensions"], arrow:true },
        { t:"Gold", s:["13 star-schema tables","16,175 order lines"], accent:true }
      ]},
      { label: "SERVE", boxes: [
        { t:"Direct Lake semantic model", s:["13 tables · 13 relationships · 24 DAX measures","Direct Lake on OneLake — no import, no refresh"] },
        { t:"Ontology", s:["16 keyed entity types, bound live to Gold","Graph traversal abandoned; edge tables kept"] }
      ]},
      { label: "CONSUME", boxes: [
        { t:"Power BI report · 5 pages, live connected", s:[
          "19,578 complete order → delivery → invoice → cash paths",
          "On-time delivery reported twice: 61.3% requested · 5.4% confirmed"], accent:true }
      ]}
    ]
  },

  veloDiagram: {
    title: "PLATFORM ARCHITECTURE · MICROSOFT FABRIC LIVE LOGISTICS · ONE WORKSPACE",
    caption: "3.44 million GPS pings, a transformation layer built from eight declarative views instead of Spark, and an ops agent that answers from the same Gold tables the report reads — click through for the step-by-step rebuild guide",
    height: 830,
    geom: [
      { ly: 84,  y: 98,  h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 },
      { ly: 262, y: 276, h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 },
      { ly: 440, y: 454, h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 },
      { ly: 618, y: 632, h:104, gap:26, ts:22, ss:14.5, t1:38, s1:64, sl:20 }
    ],
    lanes: [
      { label: "SOURCE · SEEDED AND BYTE-REPRODUCIBLE", boxes: [
        { t: "Event generator", s: ["~120 vehicles, 8 depots, 15 routes", "25,000 shipments, dirty data layer"], arrow: true },
        { t: "Backfill notebook", s: ["One of two notebooks in the build", "3.44m pings, manifest-tied"] },
        { t: "Live replay", s: ["Posts cleanly, monitor confirms", "Not in Bronze — logged, not hidden"], dashed: true }
      ]},
      { label: "TRANSFORM · MATERIALIZED LAKE VIEWS · NO SPARK IN THIS LAYER", boxes: [
        { t: "Raw Bronze", s: ["From the Eventstream, untouched", "Duplicates and disorder intact"], arrow: true },
        { t: "Silver MLVs", s: ["3 views — dedupe, ordering", "No notebook in the loop"], arrow: true },
        { t: "Gold MLVs", s: ["5 views — shipment, route, depot", "8/8 live on first attempt"], accent: true }
      ]},
      { label: "SCORE · COHORTED, LEAKAGE-CONTROLLED", boxes: [
        { t: "Scoring notebook", s: ["The other of two notebooks", "Split enforced before read"], arrow: true },
        { t: "risk_scores", s: ["gold.shipment_risk_scores", "25,000 rows, 239 high-risk"], arrow: true },
        { t: "Late rate — 9.60%", s: ["Verified three independent ways", "Notebook, model, agent's own DAX"], accent: true }
      ]},
      { label: "SERVE · AND ANSWER FOR ITSELF", boxes: [
        { t: "Direct Lake model", s: ["4 tables · 29 measures · 0 errors", "Reads Gold directly, no refresh"], arrow: true },
        { t: "Report + Ontology", s: ["5 pages, 53 visuals, verified", "Generated from files, never drawn"] },
        { t: "OperationsAgent", s: ["Substitutes a killed Data Agent", "5 ops questions, DAX-verified"], accent: true }
      ]}
    ],
    links: [
      { f:[0,1], t:[1,0], y1:202, y2:272, mid:230 },
      { f:[0,2], t:[1,0], y1:202, y2:272, mid:246, dash:true },
      { f:[1,2], t:[2,0], y1:380, y2:450, mid:415 },
      { f:[1,2], t:[3,0], tx:40, y1:380, y2:684, corridor:18, dash:true },
      { f:[2,2], t:[3,2], y1:558, y2:628, mid:593, accent:true }
    ]
  },

  palmDiagram: {
    title: "PLATFORM ARCHITECTURE \u00b7 MICROSOFT FABRIC CTRM ANALYTICS \u00b7 ONE WORKSPACE",
    caption: "120 business days of a palm oil trading book \u2014 priced, marked, attributed, graded against credit limits and hedge-tested by five T-SQL engines, then read through Direct Lake without a single import or refresh",
    height: 830,
    geom: [
      { ly: 84,  y: 98,  h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 262, y: 276, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 440, y: 454, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 618, y: 632, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 }
    ],
    lanes: [
      { label: "SOURCE \u00b7 SEEDED AND REPRODUCIBLE", boxes: [
        { t: "CTRM generator", s: ["120 business days, fixed seed", "Contracts, futures, hedges, curves"], arrow: true },
        { t: "SQL load batches", s: ["ref \u00b7 trd \u00b7 mkt \u00b7 ops", "Numbered \u2014 the keys need it"] },
        { t: "Vendor market feed", s: ["Open mirroring, notebook written", "Landing zone empty \u2014 dropped"], dashed: true }
      ]},
      { label: "COMPUTE \u00b7 FIVE T-SQL ENGINES \u00b7 NOTHING DERIVED IN DAX", boxes: [
        { t: "Curve pricing", s: ["Interpolated to each tenor", "One EXEC per business day"], arrow: true },
        { t: "MTM + attribution", s: ["Six buckets to the day\u2019s \u0394MTM", "Unexplained residual stays VISIBLE"] },
        { t: "Credit + IFRS 9", s: ["Exposure graded against limits", "Effectiveness per relationship"] }
      ]},
      { label: "PROVE \u00b7 TWICE, THEN REPLAY", boxes: [
        { t: "39 control totals", s: ["Frozen after the 120-day run", "The comparator for later runs"], arrow: true },
        { t: "Second build", s: ["Same spec, different code", "Reconciled 39 of 39"] },
        { t: "Replay determinism", s: ["Numbers identical; frozen_at moved", "CTAS table: 120 of 120 days"] }
      ]},
      { label: "SERVE \u00b7 DIRECT LAKE ON SQL, NOT ON ONELAKE", boxes: [
        { t: "Semantic model", s: ["12 tables, 82 measures, 3 calc groups", "Sql.Database, not OneLake"], arrow: true },
        { t: "Four-page report", s: ["Position \u00b7 attribution \u00b7 credit \u00b7 hedge", "Read against T-SQL truth"] },
        { t: "AltProof card", s: ["Alt-text bound as VISIBLE values", "Fails loudly when missing"], accent: true }
      ]}
    ],
    links: [
      { f: [0,1], t: [1,0], y1: 202, y2: 272, mid: 230 },
      { f: [1,2], t: [2,0], y1: 380, y2: 450, mid: 415 },
      { f: [2,2], t: [3,0], y1: 558, y2: 628, mid: 593 }
    ]
  },

  straitsDiagram: {
    title: "PLATFORM ARCHITECTURE \u00b7 MICROSOFT FABRIC OCEAN FREIGHT \u00b7 ONE WORKSPACE",
    caption: "Twelve ships, ten ports and sixty days of AIS positions \u2014 turned into port calls by a KQL geofence, drawn live on a Fabric Map, and priced into demurrage and voyage margin by eight Materialized Lake Views",
    height: 830,
    geom: [
      { ly: 84,  y: 98,  h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 262, y: 276, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 440, y: 454, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 618, y: 632, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 }
    ],
    lanes: [
      { label: "SOURCE \u00b7 SEEDED AND REPRODUCIBLE", boxes: [
        { t: "Data generator", s: ["12 vessels, 10 ports, 60 voyages", "146,205 rows, totals frozen"] },
        { t: "Variable Library", s: ["Tariff, free days, fleet size", "No number hard-coded"] },
        { t: "Replay notebook", s: ["131,544 AIS pings sent", "All of them ingested"] }
      ]},
      { label: "HOT PATH \u00b7 LIVE PINGS", boxes: [
        { t: "Eventhouse", s: ["Pings land via Eventstream", "129,600 after dedupe"], arrow: true },
        { t: "KQL geofence", s: ["Positions into port calls", "300 of 300 matched"], arrow: true },
        { t: "Fabric Map", s: ["Vessels, ports and routes", "Three live KQL layers"], accent: true }
      ]},
      { label: "TRANSFORM \u00b7 MATERIALIZED LAKE VIEWS", boxes: [
        { t: "Silver \u00b7 4 views", s: ["Pings, port events, calls, boxes", "Dedupe by GROUP BY"], arrow: true },
        { t: "Gold \u00b7 4 views", s: ["Ports, demurrage, margin, customers", "43 of 43 checks pass"], accent: true }
      ]},
      { label: "SERVE \u00b7 DIRECT LAKE", boxes: [
        { t: "Semantic model", s: ["7 tables + date, 25 measures", "9 of 9 tied figures exact"], arrow: true },
        { t: "Four-page report", s: ["45 visuals, generated from code", "Every figure checked first"] },
        { t: "Ontology", s: ["Bound over Gold, read back", "Graph never materialized"], dashed: true }
      ]}
    ],
    links: [
      { f: [0,2], t: [1,0], tx: 290, y1: 202, y2: 272, mid: 237 },
      { f: [0,0], t: [2,0], tx: 40, y1: 202, y2: 506, corridor: 18 },
      { f: [2,1], t: [3,0], tx: 290, y1: 558, y2: 628, mid: 593 },
      { f: [2,1], t: [3,2], y1: 558, y2: 628, mid: 593, dash: true }
    ]
  },

  rimbunDiagram: {
    title: "PLATFORM ARCHITECTURE \u00b7 FABRIC AND POWER PLATFORM CREDIT DESK \u00b7 ONE LOOP",
    caption: "Receivables become exposure, grades and a provision in Fabric; the scores reach a Power App through Dataverse, and every request and decision returns to the lake for the next run and the report",
    height: 830,
    geom: [
      { ly: 84,  y: 98,  h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 262, y: 276, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 440, y: 454, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 },
      { ly: 618, y: 632, h: 104, gap: 26, ts: 22, ss: 14.5, t1: 38, s1: 64, sl: 20 }
    ],
    lanes: [
      { label: "SOURCE \u00b7 SEEDED AND REPRODUCIBLE", boxes: [
        { t: "Data generator", s: ["600 customers, 90,357 invoices", "263,402 rows, totals frozen"] },
        { t: "Variable Library", s: ["As-of date, seed, window", "No number hard-coded"] },
        { t: "Dataverse history", s: ["150 requests, 150 decisions", "Tiers held in a table"] }
      ]},
      { label: "FABRIC \u00b7 GOLD, SCORES", boxes: [
        { t: "Silver \u00b7 Gold", s: ["8 Materialized Lake Views", "30 checks, 0 failed"], arrow: true },
        { t: "Scoring", s: ["ML model and scorecard", "Test AUC 0.709 and 0.692"], arrow: true },
        { t: "Provision and cache", s: ["MFRS 9: RM 546,880", "Gold scores to Dataverse"], accent: true }
      ]},
      { label: "POWER PLATFORM \u00b7 THE DESK", boxes: [
        { t: "Copy job to the lake", s: ["Requests and decisions", "Hourly, within 56 min"] },
        { t: "Approval flows", s: ["Routed by the matrix", "Decision logged"] },
        { t: "Canvas app", s: ["Limit and hold requests", "Grade beside the request"], accent: true }
      ]},
      { label: "SERVE \u00b7 DIRECT LAKE", boxes: [
        { t: "Semantic model", s: ["14 tables, 39 measures", "Read back to the cent"], arrow: true },
        { t: "Six-page report", s: ["Generated from code", "Every page captured"] },
        { t: "Refresh pipeline", s: ["13 activities, verdict gates", "Block test failed as designed"] }
      ]}
    ],
    links: [
      { f: [0,0], t: [1,0], tx: 290, y1: 202, y2: 272, mid: 237 },
      { f: [1,2], t: [2,2], y1: 380, y2: 450 },
      { f: [2,0], t: [3,0], tx: 290, y1: 558, y2: 628, mid: 593 }
    ]
  },

  /* ---------- 5. FREELANCE SERVICES ---------- */
  services: [
    {
      no: "01",
      name: "Power BI & Fabric Dashboard Build",
      pitch: "End-to-end delivery — data model, DAX, design, deployment.",
      body: "From a messy spreadsheet or a live warehouse to a report people actually open. Semantic model design, performance-tuned DAX, and a visual layer built to communicate a decision rather than decorate a page.",
      deliver: ["Semantic model & star schema", "Performance-tuned DAX", "Report design & theming", "Workspace setup, RLS & refresh", "Handover documentation"]
    },
    {
      no: "02",
      name: "Finance & Credit Analytics",
      pitch: "The specialisation — built by someone who ran the function.",
      body: "Credit risk, IFRS 9 provisioning, AR and DSO analytics, FP&A reporting, working capital and cash flow. Fifteen years running credit operations means the model gets built right the first time, and the numbers get challenged before a stakeholder does it for you.",
      deliver: ["Credit risk & IFRS 9 ECL models", "AR / DSO / collections analytics", "FP&A and management reporting", "Working capital diagnostics", "Board and lender packs"],
      accent: true
    },
    {
      no: "03",
      name: "AI Agents & Process Automation",
      pitch: "Delete the manual step, don't optimise it.",
      body: "Copilot Studio agents grounded in your own governed content, plus Power Apps, Power Automate and Azure SQL replacing the spreadsheet-and-email processes that quietly consume a finance team's month — always with a human approval gate before anything leaves the building.",
      deliver: ["Copilot Studio agent design & build", "Grounded knowledge & governance setup", "Power Apps & Power Automate flows", "Azure SQL data engineering", "Process discovery & CI assessment"]
    },
    {
      no: "04",
      name: "Corporate Training — HRDC Claimable",
      pitch: "Malaysian employers can claim this against their HRD levy.",
      body: "Certified HRD Corp trainer delivering practical Power BI, Excel and Power Platform programmes. Built from the Citizen Developer programme that upskilled 50+ analysts inside Shell — hands-on, using your data, with the goal that the team no longer needs me.",
      deliver: ["Power BI foundation → advanced DAX", "Excel & Power Query for finance", "Power Platform citizen developer track", "Custom in-house curriculum", "HRDC-claimable certification"]
    }
  ],

  /* ---------- 6. CAPABILITIES ---------- */
  skills: [
    { group: "Data & BI",        items: ["Power BI", "Microsoft Fabric", "Advanced DAX", "Data Modelling", "Power Query / ETL", "Azure SQL", "Alteryx"] },
    { group: "AI & Low-code",    items: ["Copilot Studio", "AI Agent Design", "Power Apps", "Power Automate", "Power Platform Architecture", "Azure AI"] },
    { group: "Finance",          items: ["Credit Risk & IFRS 9", "FP&A", "Working Capital", "Financial Analysis", "SAP", "Risk Management"] },
    { group: "Leadership",       items: ["Product Management", "Program Management", "Digital Transformation", "Agile Delivery", "Team Leadership", "Capability Building"] }
  ],

  /* ---------- 7. VERIFIED CREDENTIALS ----------
     Only credentials with a working verification link are listed.     */
  certs: [
    { name: "Power Platform Solution Architect Expert", issuer: "Microsoft", level: "Expert", badge: "img/badge-expert.svg",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/YeongWaiSon/E59EBBE190D61C4B?sharingId=C9A8E00030F8C72D" },
    { name: "Fabric Analytics Engineer Associate", issuer: "Microsoft", level: "Associate", badge: "img/badge-associate.svg",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/YeongWaiSon/6B3FA3104F33A5A7?sharingId=C9A8E00030F8C72D" },
    { name: "Power BI Data Analyst Associate", issuer: "Microsoft", level: "Associate", badge: "img/badge-associate.svg",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/YeongWaiSon/4483E3147AD69868?sharingId=C9A8E00030F8C72D" },
    { name: "Azure AI Engineer Associate", issuer: "Microsoft", level: "Associate", badge: "img/badge-associate.svg",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/YeongWaiSon/533FD1FDEBAE70DA?sharingId=C9A8E00030F8C72D" },
    { name: "Power Platform Functional Consultant Associate", issuer: "Microsoft", level: "Associate", badge: "img/badge-associate.svg",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/YeongWaiSon/95FDFD8E3F8BAF5F?sharingId=C9A8E00030F8C72D" },
    { name: "Certified Trainer", issuer: "HRD Corp Malaysia", level: "Trainer", badge: "img/logo-hrdcorp.png",
      url: "https://trainers.hrdcorp.gov.my/ecert/3642aa70-2aa0-11f1-9e1f-2915cdf5aecf/3ea09790-2aa0-11f1-a7a5-8d94a6f95f04" }
  ],

  /* ---------- 8. LINKS ---------- */
  links: [
    { name: "LinkedIn",        icon: "linkedin",  url: "https://www.linkedin.com/in/wai-son-yeong-46388685/" },
    { name: "Upwork",          icon: "upwork",    url: "https://www.upwork.com/freelancers/~01363fe05497ff6934?viewMode=1" },
    { name: "Microsoft Learn", icon: "microsoft", url: "https://learn.microsoft.com/en-us/users/yeongwaison/transcript/dr5pyhex5ple9xy" },
    { name: "HRD Corp",        icon: "award",     url: "https://trainers.hrdcorp.gov.my/ecert/3642aa70-2aa0-11f1-9e1f-2915cdf5aecf/3ea09790-2aa0-11f1-a7a5-8d94a6f95f04" }
  ]
};
