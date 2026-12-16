(function () {
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Single-Home Card Data (ZERO cross-card repetition, ZERO unconfirmed stats)
  // Only Work Experience (work-*) and Education (edu-*) carry their own isolated `episodes` sub-items.
  const TITLES = {
    "work-think-school": {
      title: "Think School · Talent Acquisition Intern",
      badge: "Mumbai · Jan 2026 to Apr 2026",
      year: "Jan to Apr 2026",
      org: "Think School",
      problem: "A fast-growing 15-member startup needed structured candidate evaluation across multiple functions alongside core hiring workflows.",
      did: "Screened 250+ profiles across 6+ business functions, conducted 50+ interviews, shortlisted 25 finalists in 4 months through skill-based tests, built core HR systems, and worked with founders on workforce planning and team design.",
      moved: "25 finalists shortlisted in 4 months from 250+ profiles screened and 50+ interviews conducted.",
      tags: ["Talent Acquisition", "Skill Assessments", "Workforce Planning"],
      lenses: ["all", "org", "hrbp", "analytics"],
      url: "https://thethinkschool.com/",
      img: "assets/me/thinkschool-office.jpg",
      links: [
        { label: "Think School Website ↗", href: "https://thethinkschool.com/" },
        { label: "IG @thethinkschool ↗", href: "https://www.instagram.com/thethinkschool" },
        { label: "IG @thinkschoolinsights ↗", href: "https://www.instagram.com/thinkschoolinsights" },
      ],
      episodesHeading: "Think School · Work Breakdown",
      episodes: [
        {
          num: "1",
          title: "Talent Acquisition Pipeline",
          dur: "Jan to Apr 2026",
          desc: "Screened 250+ profiles across 6+ business functions, conducted 50+ interviews, and shortlisted 25 finalists in 4 months via structured skill-based tests.",
          color: "#f59e0b",
        },
        {
          num: "2",
          title: "Workforce Planning & Core HR Systems",
          dur: "Jan to Apr 2026",
          desc: "Partnered with founders on workforce planning and foundational HR workflows for the 15-member startup.",
          color: "#ea580c",
        },
      ],
    },

    "work-goodfellows": {
      title: "Goodfellows India · HR Executive & HR Intern",
      badge: "Mumbai · Exec (Apr–Dec 2025) · Intern (Jun 2024–Mar 2025)",
      year: "Jun 2024 to Dec 2025",
      org: "Goodfellows India",
      problem: "Rapid scaling across 9 departments (45 to 75+ staff) required reliable weekly hiring throughput, clean workforce records, and supportive onboarding.",
      did: "As HR Executive (Apr to Dec 2025): supported 67% workforce growth across 9 departments, ran 25 weekly interviews, managed HR records for 45 to 75+ staff, and onboarded 15 to 30 staff monthly. As HR Intern (Jun 2024 to Mar 2025): redesigned onboarding journeys and buddy systems and delivered 900+ companionship hours over 18 months.",
      moved: "Supported 67% workforce growth across 9 departments (45 to 75+ staff) and was recognised with the Goodfellow of the Month award.",
      tags: ["Talent Acquisition", "Employee Lifecycle", "Onboarding", "HR Operations"],
      lenses: ["all", "hrbp", "analytics", "org"],
      url: "https://www.thegoodfellows.in/",
      links: [
        { label: "Goodfellows Website ↗", href: "https://www.thegoodfellows.in/" },
        { label: "IG @goodfellowsindia ↗", href: "https://www.instagram.com/goodfellowsindia" },
      ],
      episodesHeading: "Goodfellows India · Role Timeline",
      episodes: [
        {
          num: "1",
          title: "Goodfellows India · HR Executive",
          dur: "Apr to Dec 2025",
          desc: "Supported 67% workforce growth across 9 departments (45 to 75+ staff), conducted 25 interviews weekly, managed HR records, and onboarded 15 to 30 staff monthly.",
          color: "#e50914",
        },
        {
          num: "2",
          title: "Goodfellows India · HR Intern",
          dur: "Jun 2024 to Mar 2025",
          desc: "Redesigned onboarding journeys and buddy programmes, delivered 900+ companionship hours over 18 months, and was recognised with the Goodfellow of the Month award.",
          color: "#f59e0b",
        },
      ],
    },

    "work-younity": {
      title: "Younity.in · HR Team Lead",
      badge: "Remote · Jul 2023 to Jun 2024",
      year: "Jul 2023 to Jun 2024",
      org: "Younity.in",
      problem: "Remote cohorts of 30 to 40 interns needed fast onboarding, regular coaching feedback, and structured performance reviews.",
      did: "Led hiring, onboarding, skill coaching, and performance reviews for 30 to 40 interns while generating direct revenue through lead conversion.",
      moved: "Earned 2 promotions in 11 months (Business Development Intern to HR Team Lead), generated over Rs 1.3 lakh in direct sales, and won 8+ awards.",
      tags: ["HR Team Lead", "Intern Onboarding", "Performance Coaching", "L&D"],
      lenses: ["all", "hrbp", "org"],
      url: "https://www.linkedin.com/company/younity-in/about/",
      links: [
        { label: "Younity on LinkedIn ↗", href: "https://www.linkedin.com/company/younity-in/about/" },
        { label: "IG @younity.in ↗", href: "https://www.instagram.com/younity.in" },
      ],
      episodesHeading: "Younity.in · Progression & Scope",
      episodes: [
        {
          num: "1",
          title: "HR Team Lead · Cohort Operations",
          dur: "Jul 2023 to Jun 2024",
          desc: "Managed hiring, onboarding, coaching, and performance reviews for 30 to 40 interns; generated Rs 1.3 lakh+ in direct sales and earned 8+ awards.",
          color: "#14b8a6",
        },
        {
          num: "2",
          title: "Progression · 2 Promotions in 11 Months",
          dur: "2023 to 2024",
          desc: "Progressed from Business Development Intern to HR Team Lead through consistent people and revenue execution.",
          color: "#f59e0b",
        },
      ],
    },

    // EDUCATION MODALS (5 ISOLATED INSTITUTIONS - OWN SUB-ITEMS ONLY PER A3/C14/D7)
    "edu-mu": {
      title: "Masters' Union · PGP HR & Organisation Strategy",
      badge: "Gurugram · 2026 to Present",
      year: "2026 to Present",
      org: "Masters' Union",
      problem: "",
      did: "Pursuing the Postgraduate Programme in Human Resources and Organisation Strategy while serving as Founding Vice President of the HROS Club.",
      moved: "Launched the HROS for Better story campaign and club initiatives for peer HR strategy learning.",
      tags: ["HR & Organisation Strategy", "Founding VP, HROS Club"],
      lenses: ["all", "hrbp", "org"],
      url: "https://mastersunion.org/",
      links: [
        { label: "mastersunion.org ↗", href: "https://mastersunion.org/" },
        { label: "HROS for Better ↗", href: "https://hros4better.lovable.app/" },
      ],
      episodesHeading: "Masters' Union · Highlights",
      episodes: [
        {
          num: "1",
          title: "PGP in HR and Organisation Strategy",
          dur: "2026 to Present",
          desc: "Focus areas across strategic HR partnering, organisation design, and people analytics.",
          color: "#e50914",
        },
        {
          num: "2",
          title: "Founding Vice President · HROS Club",
          dur: "2026 to Present",
          desc: "Built the HROS for Better interactive campaign for student-led HR community initiatives.",
          color: "#f59e0b",
        },
      ],
    },

    "edu-isb": {
      title: "Indian School of Business · Applied Business Analytics",
      badge: "Certification · Apr 2026",
      year: "Apr 2026",
      org: "Indian School of Business (ISB Online)",
      problem: "",
      did: "Completed the executive Applied Business Analytics certification covering quantitative analysis, regression modelling, and data-driven business decisions.",
      moved: "Achieved a verified score of 95.43%.",
      tags: ["Applied Business Analytics", "Quantitative Analysis"],
      lenses: ["all", "analytics"],
      url: "",
      links: [],
      episodesHeading: "ISB · Programme Record",
      episodes: [
        {
          num: "1",
          title: "Applied Business Analytics Certification",
          dur: "Apr 2026 · 95.43%",
          desc: "Completed executive analytics coursework with a 95.43% score.",
          color: "#38bdf8",
        },
      ],
    },

    "edu-kc": {
      title: "KC College, HSNC University · BMS (Human Resources)",
      badge: "Mumbai · 2022 to 2025",
      year: "2022 to 2025",
      org: "Kishinchand Chellaram College, HSNC University",
      problem: "",
      did: "Graduated in Management Studies (HR) with a 9.96/10 CGPA, ranking Top 5 of 250+ students throughout undergrad. Served as Head of Networking at E-Cell (leading a 5-member outreach team), co-curated and hosted E-Cell's annual podcast series, served as Secretary of Outreach at IIT (National Entrepreneurship Challenge), and served as Class Representative & Assistant Contingent Leader for a 40-member BMS contingent.",
      moved: "CGPA 9.96/10 (Top 5 of 250+ students), Best Department of the Year contribution, and KC College gold medals in shot put and discus.",
      tags: ["BMS HR (9.96/10)", "Head of Networking at E-Cell", "Podcast Co-Host", "Athletics Gold"],
      lenses: ["all", "hrbp", "org"],
      url: "https://kccollege.edu.in/",
      links: [
        { label: "kccollege.edu.in ↗", href: "https://kccollege.edu.in/" },
      ],
      episodesHeading: "KC College · Academic & Campus Roles",
      episodes: [
        {
          num: "1",
          title: "BMS (Human Resources) · Top 5 of 250+",
          dur: "2022 to 2025 · 9.96/10",
          desc: "Consistent Top 5 rank across 250+ students throughout undergraduate studies.",
          color: "#3b82f6",
        },
        {
          num: "2",
          title: "Head of Networking at E-Cell & Podcast Co-Host",
          dur: "KC College",
          desc: "Led a 5-member networking team across speaker sessions and alumni outreach; co-curated and hosted the annual podcast series; Secretary of Outreach at IIT (NEC).",
          color: "#f59e0b",
        },
        {
          num: "3",
          title: "Class Rep, Assistant Contingent Leader & Athletics Gold",
          dur: "BMS Dept",
          desc: "Represented class and co-led engagement for a 40-member BMS contingent; won KC College gold medals in shot put and discus.",
          color: "#46d369",
        },
      ],
    },

    "edu-toch": {
      title: "TOC-H (RES) Public School",
      badge: "Kerala · 2020 to 2022",
      year: "2020 to 2022",
      org: "TOC-H (RES) Public School, Punalur",
      problem: "",
      did: "Completed CBSE Science stream (Class XII: 87%, Class X: 94.4%) while serving as House Captain leading event plans for a 200-member house.",
      moved: "Awarded Best Outgoing Student for academics, leadership, and extracurricular achievements.",
      tags: ["Best Outgoing Student", "House Captain (200 Members)", "CBSE"],
      lenses: ["all"],
      url: "https://tochpunalur.com/",
      links: [
        { label: "tochpunalur.com ↗", href: "https://tochpunalur.com/" },
      ],
      episodesHeading: "TOC-H · School Record",
      episodes: [
        {
          num: "1",
          title: "Academics & Best Outgoing Student",
          dur: "2020 to 2022",
          desc: "CBSE XII (Science): 87% · CBSE X: 94.4% · Recognised as Best Outgoing Student.",
          color: "#ef4444",
        },
        {
          num: "2",
          title: "House Captain · 200-Member House",
          dur: "School Leadership",
          desc: "Directed event plans and team representation across a 200-member school house.",
          color: "#f59e0b",
        },
      ],
    },

    "edu-jhu": {
      title: "Johns Hopkins University · Psychological First Aid",
      badge: "Certification · Aug 2024",
      year: "Aug 2024",
      org: "Johns Hopkins University",
      problem: "",
      did: "Completed Psychological First Aid training focused on the RAPID model (Rapport, Assessment, Prioritization, Intervention, Disposition) for empathetic listening and workplace support.",
      moved: "Applied active-listening principles directly to employee check-ins and people support.",
      tags: ["Psychological First Aid", "RAPID Model", "Employee Support"],
      lenses: ["all", "hrbp"],
      url: "",
      links: [],
      episodesHeading: "Johns Hopkins · Certification",
      episodes: [
        {
          num: "1",
          title: "Psychological First Aid & RAPID Model",
          dur: "Aug 2024",
          desc: "Trained in structured compassionate listening and support triage.",
          color: "#60a5fa",
        },
      ],
    },

    // PEOPLE ANALYTICS CARDS (NO DUPLICATED WORK STATS, NO SHARED EPISODES PER A4/C23/D5)
    "goodfellows-funnel": {
      title: "Recruitment Funnel Intelligence (3 Dashboards)",
      badge: "Goodfellows · People Analytics",
      year: "2025",
      org: "Goodfellows India",
      problem: "Hiring generated interview notes at every step, but nobody could see which stages leaked candidates or which rejection reasons recurred.",
      did: "Built 3 recruitment dashboards across her tenure (the first in her second week after joining, a mid-tenure iteration, and a final build at the end of 2025) to track application-to-offer stages and weight rejection reasons.",
      moved: "Gave teams live pipeline visibility so bottlenecked stages could be fixed directly.",
      tags: ["People Analytics", "3 Recruitment Dashboards", "Funnel Diagnostics"],
      lenses: ["all", "analytics", "hrbp"],
      url: "",
      links: [],
    },

    "goodfellows-retention": {
      title: "Engagement Initiative · Intern Journal & One-on-Ones",
      badge: "Goodfellows · Employee Relations",
      year: "2025",
      org: "Goodfellows India",
      problem: "Interns routinely exited when their fixed 6-month stints ended without structured space to voice concerns or feel connected.",
      did: "Headed employee relations and co-ran a Goodfellows engagement initiative alongside the Head of HR combining a reflection journal for interns with regular one-on-ones.",
      moved: "Next year's dashboard showed 40% of interns due to leave after their 6-month internship chose to extend.",
      tags: ["Employee Relations", "Engagement Initiative", "40% Intern Extension"],
      lenses: ["all", "hrbp", "analytics"],
      url: "",
      links: [],
    },

    "motivation-study": {
      title: "What Motivates Young Startup Talent",
      badge: "KC College Research · 75 Respondents",
      year: "2025",
      org: "KC College, HSNC University",
      problem: "What keeps 18 to 35-year-old professionals engaged inside Mumbai startups?",
      did: "Ran a 75-respondent mixed-method study in Mumbai startups combining Likert surveys, Pearson correlation (R = 0.5135 intrinsic vs R = 0.2891 extrinsic), multiple regression (R² = 26.37% intrinsic variance vs R² = 8.36% extrinsic, p < 0.00001; regression Ŷ = 0.51468 X₁ + 0.11808 X₂ + 1.18617), and coded open-ended responses (Recognition & Appreciation 51%, Career Growth 47%, Work-Life Balance 41%).",
      moved: "Intrinsic motivation showed the stronger statistical association with engagement in this sample (association, not causality).",
      tags: ["Research Design", "Regression Analysis", "N = 75 Study"],
      lenses: ["all", "analytics"],
      url: "Ashwini_Pillai_75_Respondent_Study.pdf",
      links: [
        { label: "Read Full 92-Page Study PDF ↗", href: "Ashwini_Pillai_75_Respondent_Study.pdf" },
      ],
    },

    // ORG DESIGN & SYSTEMS CARDS (MERGED & DEDUPLICATED PER B4/C9/D6)
    "think-school-org": {
      title: "Reporting Lines & Core HR Systems",
      badge: "Think School · Org Design",
      year: "2026",
      org: "Think School",
      problem: "In a fast-moving 15-member startup, roles evolved quickly and reporting lines needed clear structure.",
      did: "Designed reporting lines across business teams, set up core HR operating policies and competency frameworks, and built structured skill-based review scorecards with founders.",
      moved: "Established repeatable team design and people processes for the 15-person organisation.",
      tags: ["Organisation Design", "Reporting Structures", "Core HR Systems"],
      lenses: ["all", "org", "hrbp"],
      url: "",
      links: [],
    },

    "goodfellows-handbook": {
      title: "Employee Handbook, KPI Frameworks, SOPs & Dashboards",
      badge: "Goodfellows · People Systems",
      year: "2025",
      org: "Goodfellows India",
      problem: "Multiple growing departments needed written people policies, standard operating procedures, fair review criteria, and workforce trackers.",
      did: "Authored Goodfellows' staff handbook from scratch, set up HR policies, SOPs, KPI frameworks, performance review systems, team design frameworks, and HR MIS dashboards.",
      moved: "Standardised people documentation, performance reviews, and workforce tracking across teams.",
      tags: ["Staff Handbook", "KPI Frameworks", "HR Policies & SOPs", "MIS Dashboards"],
      lenses: ["all", "org", "hrbp", "analytics"],
      url: "",
      links: [],
    },

    // THINGS I'VE BUILT (SIDE BUILDS - NO HR NUMBERS PER D11)
    "piece-by-piece": {
      title: "Piece by Piece",
      badge: "Things I've Built · Side Build",
      year: "2026",
      org: "Side Experiment",
      problem: "Can a digital product make people put their phones down and actually talk to each other?",
      did: "Designed a collaborative mystery game where face-to-face listening and conversation move the story forward.",
      moved: "Shipped live online.",
      tags: ["Product UX", "Gamification", "Collaboration"],
      lenses: ["all", "org"],
      url: "https://piece-by-piece.ai.studio/",
      links: [{ label: "Play Piece by Piece ↗", href: "https://piece-by-piece.ai.studio/" }],
    },

    "nxt-ai": {
      title: "NXT Interface",
      badge: "Things I've Built · Side Build",
      year: "2026",
      org: "Side Experiment",
      problem: "Testing how users can review signals and context in one calm interface.",
      did: "Designed and shipped a live intelligence interface prototype.",
      moved: "Live prototype actively evolving.",
      tags: ["Product", "Interface Design", "Prototype"],
      lenses: ["all", "analytics"],
      url: "https://nxt-ai.me/",
      links: [{ label: "Open nxt-ai.me ↗", href: "https://nxt-ai.me/" }],
    },

    "local-lens": {
      title: "LocalLens India",
      badge: "Things I've Built · Side Build",
      year: "2026",
      org: "Side Experiment",
      problem: "Generic travel guides miss local neighbourhoods and over-index on tourist traps.",
      did: "Built a local-first trip planner featuring neighbourhood recommendations and custom routes.",
      moved: "Shipped live online.",
      tags: ["UX", "Travel Product", "No-Code"],
      lenses: ["all", "org"],
      url: "https://local-lens-india-me.lovable.app/",
      links: [{ label: "Open LocalLens India ↗", href: "https://local-lens-india-me.lovable.app/" }],
    },

    "hros-better": {
      title: "HROS for Better",
      badge: "Things I've Built · Story Campaign",
      year: "2026",
      org: "Masters' Union HROS Club",
      problem: "Standard campus campaign documents rarely get read end-to-end.",
      did: "Built the HROS Club campaign as a scannable interactive web story.",
      moved: "Published live alongside work as Founding Vice President, HROS Club.",
      tags: ["Storytelling", "Leadership", "HR Community"],
      lenses: ["all", "hrbp"],
      url: "https://hros4better.lovable.app/",
      links: [{ label: "Open HROS for Better ↗", href: "https://hros4better.lovable.app/" }],
    },

    // BEYOND WORK (PURE LIFE OUTSIDE WORK - NO WORK/CAMPUS DUPLICATION PER B11-B13/D12)
    "beyond-running": {
      title: "Sports & Athletics · Wesness 5K & State Medals",
      badge: "Beyond Work · Sports",
      year: "Athletics",
      org: "Sports & Endurance",
      problem: "",
      did: "Finished the Wesness 5K run; won school-level district and state medals in shot put and discus; represented Kollam district in Kerala State Sub-Junior Netball; served as school basketball team Vice Captain; and won KC College gold medals in shot put and discus.",
      moved: "",
      tags: ["Wesness 5K", "Shot Put & Discus", "State Netball", "Team Captain"],
      lenses: ["all"],
      url: "",
      links: [],
      img: "assets/me/shotput-gold.jpg",
    },

    "beyond-dance": {
      title: "Kala · Dance & Acting",
      badge: "Beyond Work · Performing Arts",
      year: "Performing Arts",
      org: "Bharatanatyam & Theatre",
      problem: "",
      did: "Trained and performed Bharatanatyam on stage alongside acting and earning school and college cultural awards.",
      moved: "",
      tags: ["Bharatanatyam", "Acting", "Cultural Awards"],
      lenses: ["all"],
      url: "",
      links: [],
      img: "assets/me/dance-stage.jpg",
    },

    "beyond-campus": {
      title: "E-Cell, KC College · Campus Leadership",
      badge: "Beyond Work · Campus",
      year: "Campus",
      org: "E-Cell & IIT Bombay NEC",
      problem: "",
      did: "Head of Networking at E-Cell, Secretary of Outreach at IIT Bombay's NEC, and part of the team behind E-Summit.",
      moved: "",
      tags: ["E-Cell", "Outreach", "E-Summit"],
      lenses: ["all"],
      url: "",
      links: [],
      img: "assets/me/esummit-team.jpg",
    },

    "beyond-stage": {
      title: "Public Speaking & Hosting",
      badge: "Beyond Work · Stage",
      year: "Speaking",
      org: "Stage & Events",
      problem: "",
      did: "Spoke at live events and moderated conversations on stage (undergraduate E-Cell and IIT outreach roles live on the KC College card).",
      moved: "",
      tags: ["Public Speaking", "Stage Hosting"],
      lenses: ["all"],
      url: "",
      links: [],
      img: "assets/me/speaking-screen.jpg",
    },
  };

  // 2. Track Switching ("HR" vs "HR Generalist") + Preserved 4 Filter Chips
  const gate = document.getElementById("profileGate");
  const heroModeBadge = document.getElementById("heroModeBadge");
  const heroSynopsis = document.getElementById("heroSynopsis");
  const heroFocusPill = document.getElementById("heroFocusPill");
  const navAvatar = document.getElementById("navAvatar");
  const catalogRows = document.getElementById("catalogRows");

  const ROW_ORDERS = {
    hr: [
      "rowTop5",
      "rowAnalytics",
      "rowOrgStructuring",
      "rowEducation",
      "rowMoreWork",
      "rowProblems",
      "rowInitiatives",
      "rowProjects",
      "rowHowIWork",
      "rowThingsBuilt",
      "culture-row",
      "rowQA",
      "rowBeyondWork",
      "rowConnect",
    ],
    generalist: [
      "rowOrgStructuring",
      "rowProjects",
      "rowThingsBuilt",
      "rowTop5",
      "rowAnalytics",
      "rowEducation",
      "rowMoreWork",
      "rowProblems",
      "rowInitiatives",
      "rowHowIWork",
      "culture-row",
      "rowQA",
      "rowBeyondWork",
      "rowConnect",
    ],
  };

  let currentMode = "hr";
  let currentLens = "all";

  function selectMode(mode) {
    currentMode = mode === "generalist" ? "generalist" : "hr";
    const order = ROW_ORDERS[currentMode];

    if (catalogRows) {
      order.forEach((id) => {
        const el = document.getElementById(id);
        if (el) catalogRows.appendChild(el);
      });
    }

    if (heroModeBadge) {
      heroModeBadge.textContent = currentMode === "generalist" ? "Track: HR Generalist" : "Track: HR";
    }
    if (navAvatar) {
      navAvatar.className = "mini-avatar " + (currentMode === "generalist" ? "gate-avatar--amber" : "gate-avatar--red");
    }

    document.querySelectorAll(".mode-chip[data-select-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-select-mode") === currentMode);
    });

    if (gate) gate.classList.add("is-hidden");
    showToast(currentMode === "generalist" ? "Track switched: HR Generalist" : "Track switched: HR");
  }

  document.querySelectorAll("[data-select-mode]").forEach((btn) => {
    btn.addEventListener("click", () => selectMode(btn.getAttribute("data-select-mode")));
  });

  // One-line lens descriptions with ZERO restated numbers (per B17)
  const LENS_STYLES = {
    all: {
      pill: "All Experience",
      synopsis:
        "I turn messy people problems into clear HR systems, structured hiring pipelines, and people-first cultures.",
    },
    hrbp: {
      pill: "HRBP & Culture",
      synopsis:
        "Highlighting people partnering, employee relations, onboarding, and culture-building across roles.",
    },
    analytics: {
      pill: "People Analytics",
      synopsis:
        "Highlighting recruitment funnel diagnostics, HR dashboards, and quantitative people research.",
    },
    org: {
      pill: "Org Design",
      synopsis:
        "Highlighting reporting lines, core HR systems, SOPs, and team design from zero.",
    },
  };

  function applyLensFilter(lens) {
    currentLens = LENS_STYLES[lens] ? lens : "all";
    const cfg = LENS_STYLES[currentLens];
    if (heroSynopsis) heroSynopsis.textContent = cfg.synopsis;
    if (heroFocusPill) heroFocusPill.textContent = cfg.pill;

    document.querySelectorAll("[data-lens-chip]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-lens-chip") === currentLens);
    });

    document.querySelectorAll(".nf-card[data-show]").forEach((card) => {
      const s = TITLES[card.getAttribute("data-show")];
      if (!s) return;
      card.style.opacity = currentLens === "all" || s.lenses.includes(currentLens) ? "1" : "0.42";
    });
  }

  document.querySelectorAll("[data-lens-chip]").forEach((chip) => {
    chip.addEventListener("click", () => applyLensFilter(chip.getAttribute("data-lens-chip")));
  });

  // 3. Header Scroll + Tabs + Home Wordmark Return + Search + Jump-to Dropdown
  const header = document.getElementById("nfHeader");
  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  const navTabs = document.querySelectorAll("[data-nav-tab]");
  const rows = document.querySelectorAll(".nf-row[data-row-tab]");
  const myListRow = document.getElementById("rowMyList");
  const searchWrap = document.getElementById("searchWrap");
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchInput = document.getElementById("searchInput");

  function setNavTab(target) {
    document.body.classList.remove("quick-mode");
    navTabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-nav-tab") === target));

    rows.forEach((row) => {
      const tabs = (row.getAttribute("data-row-tab") || "").split(" ");
      if (target === "home") {
        if (row.id === "rowMyList") row.classList.toggle("is-hidden", shortlist.size === 0);
        else row.classList.remove("is-hidden");
      } else if (target === "mylist") {
        row.classList.toggle("is-hidden", row.id !== "rowMyList");
      } else {
        row.classList.toggle("is-hidden", !tabs.includes(target));
      }
    });
  }

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-nav-tab");
      setNavTab(target);
      window.scrollTo({ top: target === "home" ? 0 : 460, behavior: RM ? "auto" : "smooth" });
    });
  });

  // Clicking "ASHWINI" in top-left acts like a "Back to Portfolio View" / Home button
  const wordmark = document.querySelector(".nf-wordmark");
  if (wordmark) {
    wordmark.addEventListener("click", (e) => {
      e.preventDefault();
      closeInfoModal();
      closePlayer();
      if (notifMenu) notifMenu.classList.remove("is-open");
      if (profileMenu) profileMenu.classList.remove("is-open");
      if (gate) gate.classList.add("is-hidden");
      if (searchWrap) searchWrap.classList.remove("is-open");
      if (searchInput) {
        searchInput.value = "";
        filterBySearch("");
      }
      setNavTab("home");
      window.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
    });
  }

  // Search box
  if (searchToggleBtn && searchWrap && searchInput) {
    searchToggleBtn.addEventListener("click", () => {
      const open = searchWrap.classList.toggle("is-open");
      if (open) searchInput.focus();
      else {
        searchInput.value = "";
        filterBySearch("");
      }
    });
    searchInput.addEventListener("input", () => filterBySearch(searchInput.value.trim().toLowerCase()));
  }

  function filterBySearch(q) {
    document.querySelectorAll(".nf-card[data-show]").forEach((card) => {
      const s = TITLES[card.getAttribute("data-show")];
      if (!s) return;
      const hay = `${s.title} ${s.org} ${s.badge} ${s.tags.join(" ")} ${s.did}`.toLowerCase();
      card.classList.toggle("is-filtered-out", Boolean(q) && !hay.includes(q));
    });
  }

  // Dropdowns ("Jump to" + Profile options)
  const notifBtn = document.getElementById("notifBtn");
  const notifMenu = document.getElementById("notifMenu");
  const profileMenuBtn = document.getElementById("profileMenuBtn");
  const profileMenu = document.getElementById("profileMenu");

  if (notifBtn && notifMenu) {
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (profileMenu) profileMenu.classList.remove("is-open");
      notifMenu.classList.toggle("is-open");
    });
  }
  if (profileMenuBtn && profileMenu) {
    profileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (notifMenu) notifMenu.classList.remove("is-open");
      profileMenu.classList.toggle("is-open");
    });
  }
  document.addEventListener("click", () => {
    if (notifMenu) notifMenu.classList.remove("is-open");
    if (profileMenu) profileMenu.classList.remove("is-open");
  });

  document.querySelectorAll("[data-jump-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-jump-target");
      setNavTab("home");
      if (notifMenu) notifMenu.classList.remove("is-open");
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    });
  });

  const switchProfileBtn = document.getElementById("switchProfileBtn");
  if (switchProfileBtn && gate) {
    switchProfileBtn.addEventListener("click", () => gate.classList.remove("is-hidden"));
  }

  // Quick 60-Second CV Mode
  function setQuickMode(on) {
    document.body.classList.toggle("quick-mode", on);
    if (gate) gate.classList.add("is-hidden");
    window.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
  }
  document.querySelectorAll("[data-quick-cv]").forEach((b) => {
    b.addEventListener("click", () => setQuickMode(true));
  });
  const backToNetflixBtn = document.getElementById("backToNetflixBtn");
  if (backToNetflixBtn) backToNetflixBtn.addEventListener("click", () => setQuickMode(false));

  // 4. My List & Reactions
  const shortlist = new Set();
  const liked = new Set();
  const myListTrack = document.getElementById("myListTrack");
  const toastEl = document.getElementById("nfToast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2000);
  }

  function renderMyList() {
    if (!myListTrack || !myListRow) return;
    myListTrack.innerHTML = "";
    shortlist.forEach((id) => {
      const s = TITLES[id];
      if (!s) return;
      const el = document.createElement("article");
      el.className = "nf-card";
      el.setAttribute("data-show", id);
      el.innerHTML = `
        <div class="card-thumb art-mu">
          <div class="card-top-row"><span class="live-tag">${s.org}</span></div>
          <div class="card-poster-title">
            <div class="card-poster-kicker">${s.badge}</div>
            <div class="card-poster-name">${s.title}</div>
          </div>
        </div>
        <div class="card-meta">
          <div class="card-actions">
            <div class="card-left-btns">
              <button class="nf-circle nf-circle--play" type="button" data-open-modal="${id}" aria-label="Open details">▶</button>
              <button class="nf-circle is-on" type="button" data-list-toggle="${id}" aria-label="Remove from My List">✓</button>
            </div>
            <button class="nf-circle" type="button" data-open-modal="${id}" aria-label="More Info">⌄</button>
          </div>
        </div>
      `;
      myListTrack.appendChild(el);
    });

    const activeTab = document.querySelector(".nf-tab.is-active")?.getAttribute("data-nav-tab");
    if (activeTab === "home" || activeTab === "mylist") {
      myListRow.classList.toggle("is-hidden", shortlist.size === 0 && activeTab === "home");
    }

    document.querySelectorAll("[data-list-toggle]").forEach((btn) => {
      const id = btn.getAttribute("data-list-toggle");
      const saved = shortlist.has(id);
      btn.classList.toggle("is-on", saved);
      btn.textContent = saved ? "✓" : "+";
    });
  }

  document.addEventListener("click", (e) => {
    const listBtn = e.target.closest("[data-list-toggle]");
    if (listBtn) {
      e.stopPropagation();
      const id = listBtn.getAttribute("data-list-toggle");
      const s = TITLES[id];
      if (shortlist.has(id)) {
        shortlist.delete(id);
        showToast("Removed from My List");
      } else {
        shortlist.add(id);
        showToast("Added to My List: " + (s ? s.title : "Item"));
      }
      renderMyList();
      return;
    }

    const likeBtn = e.target.closest("[data-like-toggle]");
    if (likeBtn) {
      e.stopPropagation();
      const id = likeBtn.getAttribute("data-like-toggle");
      if (liked.has(id)) {
        liked.delete(id);
        likeBtn.classList.remove("is-on");
      } else {
        liked.add(id);
        likeBtn.classList.add("is-on");
        showToast("Saved reaction");
      }
      return;
    }

    if (e.target.closest("a")) return;

    const modalTrigger = e.target.closest("[data-open-modal]");
    if (modalTrigger) {
      e.stopPropagation();
      openShowModal(modalTrigger.getAttribute("data-open-modal"));
    }
  });

  // 5. Isolated "More Info" Modal (Only Work & Education show own sub-items; empty fields hidden)
  const infoModal = document.getElementById("infoModal");
  const closeInfoBtn = document.getElementById("closeInfoBtn");
  const mTitle = document.getElementById("mTitle");
  const mMeta = document.getElementById("mMeta");
  const mProblemWrap = document.getElementById("mProblemWrap");
  const mProblem = document.getElementById("mProblem");
  const mDidWrap = document.getElementById("mDidWrap");
  const mDid = document.getElementById("mDid");
  const mMovedWrap = document.getElementById("mMovedWrap");
  const mMoved = document.getElementById("mMoved");
  const mTags = document.getElementById("mTags");
  const mOrg = document.getElementById("mOrg");
  const mLink = document.getElementById("mLink");
  const mExtraLinks = document.getElementById("mExtraLinks");
  const mListBtn = document.getElementById("mListBtn");
  const mImg = document.getElementById("mImg");
  const modalEpisodesBar = document.getElementById("modalEpisodesBar");
  const modalEpisodesHeading = document.getElementById("modalEpisodesHeading");
  const seasonEpisodes = document.getElementById("seasonEpisodes");

  let activeModalId = null;

  function renderOwnedEpisodes(s) {
    if (!modalEpisodesBar || !seasonEpisodes) return;
    if (!Array.isArray(s.episodes) || s.episodes.length === 0) {
      modalEpisodesBar.style.display = "none";
      seasonEpisodes.innerHTML = "";
      return;
    }

    modalEpisodesBar.style.display = "block";
    if (modalEpisodesHeading) modalEpisodesHeading.textContent = s.episodesHeading || "Details";
    seasonEpisodes.innerHTML = s.episodes
      .map(
        (ep) => `
      <div class="episode-row">
        <div class="ep-num">${ep.num}</div>
        <div class="ep-thumb" style="background:linear-gradient(135deg, ${ep.color}55, #1a1412)">EP ${ep.num}</div>
        <div>
          <div class="ep-meta"><span>${ep.title}</span><span style="color:var(--nf-muted);font-weight:500">${ep.dur}</span></div>
          <p class="ep-desc">${ep.desc}</p>
        </div>
      </div>`
      )
      .join("");
  }

  function openShowModal(id) {
    const s = TITLES[id];
    if (!s || !infoModal) return;
    activeModalId = id;
    mTitle.textContent = s.title;
    mMeta.textContent = `${s.year} · ${s.badge}`;

    if (mProblemWrap && mProblem) {
      mProblem.textContent = s.problem || "";
      mProblemWrap.style.display = s.problem ? "block" : "none";
    }
    if (mDidWrap && mDid) {
      mDid.textContent = s.did || "";
      mDidWrap.style.display = s.did ? "block" : "none";
    }
    if (mMovedWrap && mMoved) {
      mMoved.textContent = s.moved || "";
      mMovedWrap.style.display = s.moved ? "block" : "none";
    }

    mTags.textContent = s.tags.join(", ");
    mOrg.textContent = s.org;

    if (s.img && mImg) {
      mImg.src = s.img;
      mImg.alt = s.title;
      mImg.style.display = "block";
    } else if (mImg) {
      mImg.style.display = "none";
    }

    if (s.url && mLink) {
      mLink.href = s.url;
      mLink.textContent = s.url.endsWith(".pdf") ? "Read Full Study PDF ↗" : "Open Website ↗";
      mLink.style.display = "inline-flex";
    } else if (mLink) {
      mLink.style.display = "none";
    }

    if (mExtraLinks) {
      if (Array.isArray(s.links) && s.links.length) {
        mExtraLinks.innerHTML = s.links
          .map(
            (lnk) =>
              `<a class="card-ref-link" href="${lnk.href}" target="_blank" rel="noopener noreferrer">${lnk.label}</a>`
          )
          .join("");
        mExtraLinks.style.display = "flex";
      } else {
        mExtraLinks.innerHTML = "";
        mExtraLinks.style.display = "none";
      }
    }

    if (mListBtn) mListBtn.textContent = shortlist.has(id) ? "✓" : "+";
    renderOwnedEpisodes(s);
    infoModal.classList.add("is-open");
    infoModal.setAttribute("aria-hidden", "false");
    closeInfoBtn.focus();
  }

  function closeInfoModal() {
    if (!infoModal) return;
    infoModal.classList.remove("is-open");
    infoModal.setAttribute("aria-hidden", "true");
  }

  if (mListBtn) {
    mListBtn.addEventListener("click", () => {
      if (!activeModalId) return;
      if (shortlist.has(activeModalId)) shortlist.delete(activeModalId);
      else shortlist.add(activeModalId);
      mListBtn.textContent = shortlist.has(activeModalId) ? "✓" : "+";
      renderMyList();
    });
  }

  if (closeInfoBtn) closeInfoBtn.addEventListener("click", closeInfoModal);
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) closeInfoModal();
    });
  }

  // 6. Reel Player ("Play 60s Reel" & "My video" - exact confirmed figures per B20/D13)
  const REEL = [
    {
      ep: "Episode 1 of 4 · Think School",
      title: "Talent Pipeline & Core HR Systems",
      body: "Screened 250+ profiles across 6+ business functions, conducted 50+ interviews, and shortlisted 25 finalists in 4 months while setting up core HR systems and reporting lines for a 15-member startup.",
      img: "assets/me/headshot.jpg",
      pct: 25,
    },
    {
      ep: "Episode 2 of 4 · Goodfellows India",
      title: "45 to 75+ Staff & 40% Intern Extensions",
      body: "Supported 67% workforce growth across 9 departments, built 3 recruitment dashboards, co-ran an intern journal and one-on-ones engagement initiative where 40% of interns due to leave after their 6-month stint chose to extend, and won Goodfellow of the Month.",
      img: "assets/me/speaking-screen.jpg",
      pct: 50,
    },
    {
      ep: "Episode 3 of 4 · Analytics & Research",
      title: "75-Person Study & 95.43% ISB Analytics",
      body: "Mixed-method study of 75 young startup professionals in Mumbai showing intrinsic motivation had the stronger association with engagement (R = 0.5135 vs R = 0.2891), alongside a 95.43% score in ISB Applied Business Analytics.",
      img: "assets/me/dance-stage.jpg",
      pct: 75,
    },
    {
      ep: "Episode 4 of 4 · Beyond Work",
      title: "Public Speaking, Sports & Kala",
      body: "Wesness 5K finisher, school district/state shot put and discus medals, Kerala State Sub-Junior Netball, KC College athletics gold, live stage hosting, and Bharatanatyam.",
      img: "assets/me/shotput-gold.jpg",
      pct: 100,
    },
  ];

  const playerModal = document.getElementById("playerModal");
  const closePlayerBtn = document.getElementById("closePlayerBtn");
  const playerEp = document.getElementById("playerEp");
  const playerTitle = document.getElementById("playerTitle");
  const playerBody = document.getElementById("playerBody");
  const playerImg = document.getElementById("playerImg");
  const playerFill = document.getElementById("playerFill");
  const playerPrev = document.getElementById("playerPrev");
  const playerNext = document.getElementById("playerNext");
  let reelIdx = 0;

  function renderPlayer() {
    const r = REEL[reelIdx];
    playerEp.textContent = r.ep;
    playerTitle.textContent = r.title;
    playerBody.textContent = r.body;
    playerImg.src = r.img;
    playerImg.alt = r.title;
    playerFill.style.width = r.pct + "%";
  }

  function openPlayer() {
    reelIdx = 0;
    renderPlayer();
    playerModal.classList.add("is-open");
    playerModal.setAttribute("aria-hidden", "false");
    closePlayerBtn.focus();
  }

  function closePlayer() {
    if (!playerModal) return;
    playerModal.classList.remove("is-open");
    playerModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-play-reel]").forEach((b) => {
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      openPlayer();
    });
  });

  if (playerNext) {
    playerNext.addEventListener("click", () => {
      reelIdx = (reelIdx + 1) % REEL.length;
      renderPlayer();
    });
  }
  if (playerPrev) {
    playerPrev.addEventListener("click", () => {
      reelIdx = (reelIdx - 1 + REEL.length) % REEL.length;
      renderPlayer();
    });
  }
  if (closePlayerBtn) closePlayerBtn.addEventListener("click", closePlayer);
  if (playerModal) {
    playerModal.addEventListener("click", (e) => {
      if (e.target === playerModal) closePlayer();
    });
  }

  // 7. Panel Q&A Episodes (Consistent with owning cards per B20/D13)
  const QA_ANSWERS = {
    ep1: "The work found me before the title did. At Think School I helped set up core HR systems and reporting lines for a 15-member startup. At Goodfellows I built 3 recruitment dashboards and authored the employee handbook, KPI frameworks, and SOPs myself. Masters' Union is me matching the degree to the work I already do.",
    ep2: "At Goodfellows, hiring produced interview notes at every step, but nobody knew where good candidates dropped out. I built 3 recruitment dashboards to map stage conversions and weight rejection reasons, and co-ran an intern reflection journal and one-on-ones initiative with the Head of HR where 40% of interns due to leave after their 6-month stint chose to extend.",
    ep3: "Two ways. At Goodfellows, 3 recruitment dashboards tracking conversion by stage and rejection reasons across hiring cycles. In my KC College study, 75 respondents aged 18 to 35 in Mumbai startups: Likert surveys, Pearson correlation (R = 0.5135 intrinsic vs R = 0.2891 extrinsic), multiple regression, and theme coding (association, not causality).",
    ep4: "Listen first so I understand the human context before drafting rules. Isolate the real leak under the first symptom using stage data and honest check-ins. Ship lightweight, clear systems with numbers attached so teams decide with evidence instead of guesswork.",
    ep5: "Five plain rules: get close to the people first; find the real problem under the first one; use structure to help people thrive, not control them; let data settle arguments; make it fun, then make it work.",
  };

  const qaRows = document.querySelectorAll("[data-qa-ep]");
  const qaActiveAns = document.getElementById("qaActiveAns");
  const qaPanel = qaActiveAns ? qaActiveAns.parentElement : null;
  if (qaPanel) qaPanel.style.display = "none";
  qaRows.forEach((row) => {
    row.addEventListener("click", () => {
      qaRows.forEach((r) => r.classList.remove("is-active"));
      row.classList.add("is-active");
      const key = row.getAttribute("data-qa-ep");
      if (qaActiveAns && QA_ANSWERS[key]) qaActiveAns.textContent = QA_ANSWERS[key];
      if (qaPanel) qaPanel.style.display = "block";
    });
  });

  // 8. Copy Email & Escape
  function copyEmail() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText("ashwini.pillai2027@mastersunion.org")
        .then(() => showToast("Email copied: ashwini.pillai2027@mastersunion.org"));
    }
  }
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyConnectBtn = document.getElementById("copyEmailConnectBtn");
  if (copyBtn) copyBtn.addEventListener("click", copyEmail);
  if (copyConnectBtn) copyConnectBtn.addEventListener("click", copyEmail);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeInfoModal();
      closePlayer();
    }
  });
})();

/* Motion pass (Dec 16): scroll reveals, case-card tilt, career spine, name decode, header clock.
   No library. Every effect has a reduced-motion fallback in styles.css. */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1. scroll reveals
  var targets = document.querySelectorAll(".nf-row, .case-card, .culture-card, .mw-group, .edu-list li");
  if (!reduce && "IntersectionObserver" in window && targets.length) {
    document.querySelectorAll(".nf-row").forEach(function (row) {
      row.querySelectorAll(".case-card, .culture-card, .mw-group, .edu-list li").forEach(function (el, i) {
        el.style.setProperty("--d", Math.min(i * 55, 280) + "ms");
      });
    });
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
    targets.forEach(function (el) { io.observe(el); });
    // safety: never leave a section invisible if the observer misbehaves
    setTimeout(function () {
      document.querySelectorAll(".reveal:not(.is-in)").forEach(function (el) { el.classList.add("is-in"); });
    }, 2600);
  }

  // 2. tilt + spotlight, case cards only, fine pointers only
  if (!reduce && fine) {
    document.querySelectorAll(".case-card").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var r = card.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width;
        var py = (ev.clientY - r.top) / r.height;
        card.style.setProperty("--ry", ((px - 0.5) * 6).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - py) * 5).toFixed(2) + "deg");
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    });
  }

  // 3. career spine draws as it enters
  var fill = document.getElementById("careerFill");
  var track = document.querySelector(".career-track");
  if (fill && track) {
    if (reduce) {
      fill.style.strokeDashoffset = "0";
    } else {
      var raf = null;
      var update = function () {
        raf = null;
        var r = track.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55)));
        fill.style.strokeDashoffset = String(1000 * (1 - p));
      };
      addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
      addEventListener("resize", update);
      update();
    }
  }

  // 4. name decode, once, on load
  var mark = document.querySelector(".nf-wordmark");
  if (mark && !reduce) {
    var real = mark.textContent.trim();
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*";
    var frame = 0, total = 26;
    var tick = function () {
      frame++;
      var settled = Math.floor((frame / total) * real.length);
      mark.textContent = real.split("").map(function (ch, i) {
        if (i < settled || ch === " ") return ch;
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join("");
      if (frame < total) requestAnimationFrame(tick); else mark.textContent = real;
    };
    requestAnimationFrame(tick);
  }

  // 5. header clock, her timezone
  var clock = document.getElementById("nfClock");
  if (clock) {
    var paint = function () {
      clock.textContent = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata"
      }).format(new Date()) + " IST";
    };
    paint();
    setInterval(paint, 30000);
  }
})();
