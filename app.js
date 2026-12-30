(function () {
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Single-Home Card Data (Only Work Experience and Education keep own sub-items)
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
        },
        {
          num: "2",
          title: "Workforce Planning & Core HR Systems",
          dur: "Jan to Apr 2026",
          desc: "Partnered with founders on workforce planning and foundational HR workflows for the 15-member startup.",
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
      moved: "Supported 67% workforce growth across 9 departments (45 to 75+ staff) and became the first part-time intern to win Goodfellow of the Month.",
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
        },
        {
          num: "2",
          title: "Goodfellows India · HR Intern",
          dur: "Jun 2024 to Mar 2025",
          desc: "Redesigned onboarding journeys and buddy programmes, delivered 900+ companionship hours over 18 months, and became the first part-time intern to receive Goodfellow of the Month.",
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
        },
        {
          num: "2",
          title: "Progression · 2 Promotions in 11 Months",
          dur: "2023 to 2024",
          desc: "Progressed from Business Development Intern to HR Team Lead through consistent people and revenue execution.",
        },
      ],
    },

    // EDUCATION MODALS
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
        },
        {
          num: "2",
          title: "Founding Vice President · HROS Club",
          dur: "2026 to Present",
          desc: "Built the HROS for Better interactive campaign for student-led HR community initiatives.",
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
      links: [{ label: "kccollege.edu.in ↗", href: "https://kccollege.edu.in/" }],
      episodesHeading: "KC College · Academic & Campus Roles",
      episodes: [
        {
          num: "1",
          title: "BMS (Human Resources) · Top 5 of 250+",
          dur: "2022 to 2025 · 9.96/10",
          desc: "Consistent Top 5 rank across 250+ students throughout undergraduate studies.",
        },
        {
          num: "2",
          title: "Head of Networking at E-Cell & Podcast Co-Host",
          dur: "KC College",
          desc: "Led a 5-member networking team across speaker sessions and alumni outreach; co-curated and hosted the annual podcast series; Secretary of Outreach at IIT (NEC).",
        },
        {
          num: "3",
          title: "Class Rep, Assistant Contingent Leader & Athletics Gold",
          dur: "BMS Dept",
          desc: "Represented class and co-led engagement for a 40-member BMS contingent; won KC College gold medals in shot put and discus.",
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
      links: [{ label: "tochpunalur.com ↗", href: "https://tochpunalur.com/" }],
      episodesHeading: "TOC-H · School Record",
      episodes: [
        {
          num: "1",
          title: "Academics & Best Outgoing Student",
          dur: "2020 to 2022",
          desc: "CBSE XII (Science): 87% · CBSE X: 94.4% · Recognised as Best Outgoing Student.",
        },
      ],
    },

    "edu-jhu": {
      title: "Johns Hopkins University · Psychological First Aid & RAPID",
      badge: "Certification · Aug 2024",
      year: "Aug 2024",
      org: "Johns Hopkins University",
      problem: "",
      did: "Completed formal Psychological First Aid & RAPID Model training focused on active reflective listening, stabilization, and empathetic workplace support.",
      moved: "Applied structured active-listening practices across employee relations check-ins and one-on-ones.",
      tags: ["Psychological First Aid", "RAPID Model", "Employee Support"],
      lenses: ["all", "hrbp"],
      url: "",
      links: [],
      episodesHeading: "Certification Scope",
      episodes: [
        {
          num: "1",
          title: "RAPID Model & Reflective Listening",
          dur: "Aug 2024",
          desc: "Rapport, Assessment, Prioritisation, Intervention, and Disposition framework training.",
        },
      ],
    },

    // PEOPLE ANALYTICS MODALS
    "goodfellows-funnel": {
      title: "Recruitment Funnel Intelligence (3 Dashboards)",
      badge: "Goodfellows · People Analytics",
      year: "2024 to 2025",
      org: "Goodfellows India",
      problem: "Interviews produced candidate notes at every stage, but leadership lacked visibility into stage drop-off ratios and rejection drivers.",
      did: "Built 3 recruitment dashboards (first built in the 2nd week after joining, a mid-tenure update, and one at the end of 2025) to track funnel conversions and weight candidate rejection reasons.",
      moved: "Replaced fragmented interview tracking with structured stage-conversion reporting.",
      tags: ["Recruitment Analytics", "3 Dashboards", "Pipeline Diagnostics"],
      lenses: ["all", "analytics", "hrbp"],
      url: "",
      links: [],
    },

    "goodfellows-retention": {
      title: "Engagement Initiative · Intern Journal & One-on-Ones",
      badge: "Goodfellows · Employee Relations",
      year: "2024 to 2025",
      org: "Goodfellows India",
      problem: "Intern cohorts were routinely churning at the end of fixed 6-month stints.",
      did: "Headed employee relations and co-ran an engagement initiative with the Head of HR pairing regular one-on-ones with a structured reflection journal for interns.",
      moved: "Next year's dashboard showed 40% of interns due to leave after their 6-month internship chose to extend.",
      tags: ["Employee Relations", "Engagement Initiative", "One-on-Ones"],
      lenses: ["all", "hrbp", "analytics"],
      url: "",
      links: [],
    },

    "motivation-study": {
      title: "What Motivates Young Startup Talent",
      badge: "Primary Quantitative Research · KC College",
      year: "2025",
      org: "KC College (Primary Research Study)",
      problem: "Early startups often rely on guesswork around pay vs autonomy when trying to engage young professionals.",
      did: "Designed and ran a 75-respondent study (aged 18 to 35 in Mumbai startups) using Likert surveys, Pearson correlation, multiple regression, and qualitative theme coding.",
      moved: "Intrinsic motivation correlated strongly at R = 0.5135 (R² = 26.37%, p < 0.00001) vs extrinsic R = 0.2891 (R² = 8.36%); top qualitative themes were Recognition (51%), Career Growth (47%), and Work-Life Balance (41%).",
      tags: ["People Analytics", "Linear Regression", "75 Respondents"],
      lenses: ["all", "analytics", "hrbp"],
      url: "Ashwini_Pillai_75_Respondent_Study.pdf",
      links: [
        { label: "Read Full 92-Page Study PDF ↗", href: "Ashwini_Pillai_75_Respondent_Study.pdf" },
      ],
    },

    // ORG DESIGN MODALS
    "think-school-org": {
      title: "Reporting Lines & Core HR Systems",
      badge: "Think School · Org Design & Systems",
      year: "Jan to Apr 2026",
      org: "Think School",
      problem: "A fast-moving 15-member startup operated without formal reporting clarity or written competency and performance rubrics.",
      did: "Worked alongside founders on team design, reporting lines, competency frameworks, skill-based candidate tests, and foundational HR workflows.",
      moved: "Established clear reporting structures and repeatable HR systems across a 15-person team.",
      tags: ["Org Design", "Reporting Lines", "Core HR Systems"],
      lenses: ["all", "org", "hrbp"],
      url: "",
      links: [],
    },

    "goodfellows-handbook": {
      title: "Handbook, KPI Frameworks, SOPs & MIS Systems",
      badge: "Goodfellows · People Systems",
      year: "2024 to 2025",
      org: "Goodfellows India",
      problem: "Consistent onboarding, performance expectations, and HR processes needed documented handbooks, SOPs, and structured tracking across teams.",
      did: "Authored the staff handbook, HR policies, SOPs, KPI frameworks, review systems, HR MIS dashboards, and team design frameworks to standardise people operations.",
      moved: "Delivered a unified people documentation and KPI review framework across departments.",
      tags: ["Staff Handbook", "KPI Frameworks", "SOPs", "HR MIS Dashboards"],
      lenses: ["all", "org", "hrbp"],
      url: "",
      links: [],
    },

    // SIDE BUILDS
    "piece-by-piece": {
      title: "Piece by Piece · Collaborative Mystery Game",
      badge: "Side Build · Live Game",
      year: "2026",
      org: "Live Interactive Build",
      problem: "Built an asymmetric collaborative story experience where communication between players drives discovery.",
      did: "Designed game mechanics, dialogue flow, and live interactive state.",
      moved: "Shipped playable game live on AI Studio.",
      tags: ["Game Design", "UX", "Interactive"],
      lenses: ["all"],
      url: "https://piece-by-piece.ai.studio/",
      links: [{ label: "Play Piece by Piece ↗", href: "https://piece-by-piece.ai.studio/" }],
    },

    "nxt-ai": {
      title: "NXT · Executive Intelligence Interface",
      badge: "Side Build · Work in Progress",
      year: "2026",
      org: "Product Experiment",
      problem: "Exploring an executive workflow interface for sharper operational clarity.",
      did: "Designed and shipped live interface iterations while continuing active improvements.",
      moved: "Live web build evolving continuously at nxt-ai.me.",
      tags: ["Product Build", "Work in Progress"],
      lenses: ["all"],
      url: "https://nxt-ai.me/",
      links: [{ label: "Open nxt-ai.me ↗", href: "https://nxt-ai.me/" }],
    },

    "local-lens": {
      title: "LocalLens India · Travel & Discovery Planner",
      badge: "Side Build · Shipped",
      year: "2026",
      org: "Web Product",
      problem: "Built a cleaner local-first travel discovery interface spotlighting custom routes and lesser-known places.",
      did: "Designed curated city flows and responsive itinerary cards.",
      moved: "Shipped live web app at local-lens-india-me.lovable.app.",
      tags: ["Product Design", "Travel", "Web App"],
      lenses: ["all"],
      url: "https://local-lens-india-me.lovable.app/",
      links: [{ label: "Open LocalLens India ↗", href: "https://local-lens-india-me.lovable.app/" }],
    },

    "hros-better": {
      title: "HROS for Better · Interactive Club Campaign",
      badge: "Masters' Union · HROS Club",
      year: "2026",
      org: "Masters' Union HROS Club",
      problem: "Translating student-led HR & Organisation Strategy club initiatives into an interactive digital showcase.",
      did: "Co-created and shipped the HROS for Better story campaign as Founding Vice President.",
      moved: "Live interactive showcase at hros4better.lovable.app.",
      tags: ["Community", "Founding VP", "Interactive Story"],
      lenses: ["all", "hrbp"],
      url: "https://hros4better.lovable.app/",
      links: [{ label: "Open HROS for Better ↗", href: "https://hros4better.lovable.app/" }],
    },

    // BEYOND WORK
    "beyond-stage": {
      title: "Public Speaking & Live Hosting",
      badge: "Beyond Work · Stage",
      year: "Ongoing",
      org: "Stage & Events",
      problem: "",
      did: "Live event hosting, panel moderation, and structured public speaking on campus and stage events.",
      moved: "Comfortable leading rooms clearly without scripts.",
      tags: ["Public Speaking", "Hosting", "Moderation"],
      lenses: ["all"],
      img: "assets/me/candid-3-stage.jpg",
      url: "",
      links: [],
    },

    "beyond-running": {
      title: "Wesness 5K & Athletics",
      badge: "Beyond Work · Sports",
      year: "School & College",
      org: "Sports & Endurance",
      problem: "",
      did: "Completed the Wesness 5K run alongside years of competitive athletics: school district and state shot put & discus medals, Kerala State Sub-Junior Netball championship, school basketball Vice Captain, and KC College gold medals in shot put and discus.",
      moved: "Consistent endurance training and team sport discipline.",
      tags: ["Wesness 5K", "Shot Put & Discus Gold", "Netball & Basketball"],
      lenses: ["all"],
      img: "assets/me/candid-1-running.jpg",
      url: "",
      links: [],
    },

    "beyond-dance": {
      title: "Kala · Classical Dance & Stage Craft",
      badge: "Beyond Work · Arts",
      year: "Ongoing",
      org: "Bharatanatyam & Theatre",
      problem: "",
      did: "Dedicated years to Bharatanatyam classical dance training, live stage choreography, acting, and cultural showcases.",
      moved: "Sustained artistic discipline across classical dance and theatre.",
      tags: ["Bharatanatyam", "Acting", "Cultural Awards"],
      lenses: ["all"],
      img: "assets/me/candid-2-bharatanatyam.jpg",
      url: "",
      links: [],
    },
  };

  // 2. Profile Gate, Track Ordering & Hub Tab Switching
  const gate = document.getElementById("profileGate");
  const heroModeBadge = document.getElementById("heroModeBadge");
  const heroFocusPill = document.getElementById("heroFocusPill");
  const heroSynopsis = document.getElementById("heroSynopsis");
  const navAvatar = document.getElementById("navAvatar");

  const hubTabs = document.querySelectorAll("[data-hub-tab]");
  const hubPanels = document.querySelectorAll(".hub-panel");

  function setHubTab(name) {
    hubTabs.forEach((btn) => {
      const active = btn.getAttribute("data-hub-tab") === name;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    hubPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === "hub-" + name);
    });
  }

  hubTabs.forEach((btn) => {
    btn.addEventListener("click", () => setHubTab(btn.getAttribute("data-hub-tab")));
  });

  let currentMode = "hr";
  let currentLens = "all";

  function selectMode(mode) {
    currentMode = mode === "generalist" ? "generalist" : "hr";

    // HR Generalist opens Org Design & Systems first; HR opens Top 5 Releases
    setHubTab(currentMode === "generalist" ? "org" : "releases");

    if (heroModeBadge) {
      heroModeBadge.textContent = currentMode === "generalist" ? "Track: HR Generalist" : "Track: HR";
    }
    if (navAvatar) {
      navAvatar.className = "mini-avatar " + (currentMode === "generalist" ? "mini-avatar--gen" : "mini-avatar--hr");
    }

    document.querySelectorAll(".mode-chip[data-select-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-select-mode") === currentMode);
    });

    if (gate) gate.classList.add("is-hidden");
    showToast(currentMode === "generalist" ? "Track: HR Generalist" : "Track: HR");
  }

  document.querySelectorAll("[data-select-mode]").forEach((btn) => {
    btn.addEventListener("click", () => selectMode(btn.getAttribute("data-select-mode")));
  });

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

    if (currentLens === "analytics") setHubTab("analytics");
    else if (currentLens === "org") setHubTab("org");

    document.querySelectorAll("[data-lens-chip]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-lens-chip") === currentLens);
    });

    document.querySelectorAll(".card[data-show]").forEach((card) => {
      const s = TITLES[card.getAttribute("data-show")];
      if (!s) return;
      card.style.opacity = currentLens === "all" || s.lenses.includes(currentLens) ? "1" : "0.4";
    });
  }

  document.querySelectorAll("[data-lens-chip]").forEach((chip) => {
    chip.addEventListener("click", () => applyLensFilter(chip.getAttribute("data-lens-chip")));
  });

  // 3. Header Scroll + Tabs + Home Wordmark Return + Search + Jump Menu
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

    if (target === "analytics") setHubTab("analytics");
    else if (target === "hr" && currentMode === "generalist") setHubTab("org");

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
      window.scrollTo({ top: target === "home" ? 0 : 420, behavior: RM ? "auto" : "smooth" });
    });
  });

  // Top-left "ASHWINI" acts as "Back to Portfolio View" / Home reset button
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

  if (searchToggleBtn && searchWrap && searchInput) {
    searchToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = searchWrap.classList.toggle("is-open");
      if (open) searchInput.focus();
      else {
        searchInput.value = "";
        filterBySearch("");
      }
    });
    searchInput.addEventListener("input", () => filterBySearch(searchInput.value));
  }

  function filterBySearch(q) {
    const query = q.trim().toLowerCase();
    document.querySelectorAll(".card[data-show]").forEach((card) => {
      if (!query) {
        card.classList.remove("is-filtered-out");
        return;
      }
      const key = card.getAttribute("data-show");
      const s = TITLES[key];
      const hay = s
        ? `${s.title} ${s.badge} ${s.org} ${s.did} ${s.tags.join(" ")}`.toLowerCase()
        : card.textContent.toLowerCase();
      card.classList.toggle("is-filtered-out", !hay.includes(query));
    });
  }

  const notifBtn = document.getElementById("notifBtn");
  const notifMenu = document.getElementById("notifMenu");
  const profileMenuBtn = document.getElementById("profileMenuBtn");
  const profileMenu = document.getElementById("profileMenu");
  const switchProfileBtn = document.getElementById("switchProfileBtn");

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
  if (switchProfileBtn && gate) {
    switchProfileBtn.addEventListener("click", () => {
      profileMenu.classList.remove("is-open");
      document.body.classList.remove("quick-mode");
      gate.classList.remove("is-hidden");
    });
  }

  document.querySelectorAll("[data-jump-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-jump-target");
      if (notifMenu) notifMenu.classList.remove("is-open");
      setNavTab("home");
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    });
  });

  document.addEventListener("click", () => {
    if (notifMenu) notifMenu.classList.remove("is-open");
    if (profileMenu) profileMenu.classList.remove("is-open");
  });

  // Quick 60-Second CV toggle
  function openQuickCv() {
    if (gate) gate.classList.add("is-hidden");
    if (profileMenu) profileMenu.classList.remove("is-open");
    document.body.classList.add("quick-mode");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  document.querySelectorAll("[data-quick-cv]").forEach((b) => b.addEventListener("click", openQuickCv));

  const backBtn = document.getElementById("backToNetflixBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      document.body.classList.remove("quick-mode");
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  // 4. My Shortlist & Reactions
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
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2200);
  }

  function renderMyList() {
    if (!myListTrack || !myListRow) return;
    myListTrack.innerHTML = "";
    shortlist.forEach((id) => {
      const s = TITLES[id];
      if (!s) return;
      const el = document.createElement("article");
      el.className = "card";
      el.setAttribute("data-open-modal", id);
      el.innerHTML = `
        <div class="card-body">
          <span class="card-subtitle">${s.org}</span>
          <h3 class="card-title">${s.title}</h3>
          <p class="card-copy">${s.did}</p>
        </div>
        <div class="card-foot">
          <span class="card-foot-cta">Open details →</span>
          <button class="icon-circle is-on" type="button" data-list-toggle="${id}" aria-label="Remove from My List">✓</button>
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
        showToast("Saved: " + (s ? s.title : "Item"));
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

  // 5. Isolated Modal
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
      <div class="episode-item">
        <div style="display:flex;justify-content:space-between;gap:12px;font-weight:600;font-size:13.5px;margin-bottom:4px">
          <span>${ep.num}. ${ep.title}</span>
          <span style="color:var(--text-muted);font-weight:500">${ep.dur}</span>
        </div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary)">${ep.desc}</p>
      </div>`
      )
      .join("");
  }

  function openShowModal(id) {
    const s = TITLES[id];
    if (!s || !infoModal) return;
    activeModalId = id;
    mTitle.textContent = s.title;
    mMeta.textContent = s.badge && s.badge.includes(s.year) ? s.badge : `${s.year} · ${s.badge}`;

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
      mImg.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
      mImg.style.display = "none";
    }

    if (s.url && mLink) {
      mLink.href = s.url;
      mLink.textContent = s.url.endsWith(".pdf") ? "Read Full Study PDF (92p) ↗" : "Open Website ↗";
      mLink.style.display = "inline-flex";
    } else if (mLink) {
      mLink.style.display = "none";
    }

    if (mExtraLinks) {
      const secondaryLinks = Array.isArray(s.links)
        ? s.links.filter((lnk) => lnk.href !== s.url)
        : [];
      if (secondaryLinks.length) {
        mExtraLinks.innerHTML = secondaryLinks
          .map(
            (lnk) =>
              `<a class="inline-link" href="${lnk.href}" target="_blank" rel="noopener noreferrer">${lnk.label}</a>`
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
    mListBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!activeModalId) return;
      if (shortlist.has(activeModalId)) {
        shortlist.delete(activeModalId);
        showToast("Removed from My List");
      } else {
        shortlist.add(activeModalId);
        showToast("Added to My List");
      }
      renderMyList();
      mListBtn.textContent = shortlist.has(activeModalId) ? "✓" : "+";
    });
  }

  if (closeInfoBtn) closeInfoBtn.addEventListener("click", closeInfoModal);
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) closeInfoModal();
    });
  }

  // 6. Reel Player
  const REEL = [
    {
      ep: "Episode 1 of 4 · About Me & Think School",
      title: "0-to-1 Hiring & Systems at Think School",
      body: "250+ profiles screened across 6+ business functions, 50+ interviews, and 25 finalists shortlisted in 4 months via skill-based tests, alongside building core HR systems and reporting lines for a 15-member startup.",
      img: "assets/me/headshot.jpg",
      pct: 25,
    },
    {
      ep: "Episode 2 of 4 · Goodfellows India",
      title: "45 to 75+ Staff & Engagement Initiative",
      body: "HR Executive (Apr to Dec 2025): supported 67% growth across 9 departments, 25 weekly interviews, 15 to 30 monthly onboardings, staff handbooks, KPIs, and SOPs. Next year's dashboard showed 40% of interns due to leave after their 6-month stint chose to extend.",
      img: "assets/me/candid-3-stage.jpg",
      pct: 50,
    },
    {
      ep: "Episode 3 of 4 · Analytics & Research",
      title: "ISB Analytics & 75-Respondent Study",
      body: "3 recruitment dashboards built at Goodfellows (2nd week after joining, mid-tenure, and end of 2025), ISB Applied Business Analytics (95.43%), and KC College 75-respondent research (R = 0.5135 intrinsic vs R = 0.2891 extrinsic).",
      img: "assets/me/headshot.jpg",
      pct: 75,
    },
    {
      ep: "Episode 4 of 4 · Beyond Work",
      title: "Stage, Athletics & Kala",
      body: "Founding VP of the Masters' Union HROS Club alongside Wesness 5K finishing, school/college athletics gold, live stage hosting, and Bharatanatyam.",
      img: "assets/me/candid-1-running.jpg",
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

  // 7. Panel Q&A
  const QA_ANSWERS = {
    ep1: "The work found me before the title did. At Think School I helped set up core HR systems and reporting lines for a 15-member startup. At Goodfellows I built 3 recruitment dashboards and authored the employee handbook, KPI frameworks, and SOPs myself. Masters' Union is me matching the degree to the work I already do.",
    ep2: "At Goodfellows, hiring produced interview notes at every step, but nobody knew where good candidates dropped out. I built 3 recruitment dashboards to map stage conversions and weight rejection reasons, and co-ran an intern reflection journal and one-on-ones initiative with the Head of HR where 40% of interns due to leave after their 6-month stint chose to extend.",
    ep3: "Two ways. At Goodfellows, 3 recruitment dashboards tracking conversion by stage and rejection reasons across hiring cycles. In my KC College study, 75 respondents aged 18 to 35 in Mumbai startups: Likert surveys, Pearson correlation (R = 0.5135 intrinsic vs R = 0.2891 extrinsic), multiple regression, and theme coding (association, not causality).",
    ep4: "Listen first so I understand the human context before drafting rules. Isolate the real leak under the first symptom using stage data and honest check-ins. Ship lightweight, clear systems with numbers attached so teams decide with evidence instead of guesswork.",
    ep5: "Five plain rules: get close to the people first; find the real problem under the first one; use structure to help people thrive, not control them; let data settle arguments; make it fun, then make it work.",
  };

  const qaRows = document.querySelectorAll("[data-qa-ep]");
  const qaActiveAns = document.getElementById("qaActiveAns");
  qaRows.forEach((row) => {
    row.addEventListener("click", () => {
      qaRows.forEach((r) => r.classList.remove("is-active"));
      row.classList.add("is-active");
      const key = row.getAttribute("data-qa-ep");
      if (qaActiveAns && QA_ANSWERS[key]) qaActiveAns.textContent = QA_ANSWERS[key];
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
