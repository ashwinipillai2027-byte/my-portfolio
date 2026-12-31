(function () {
  let RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches; window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", e => { RM = e.matches; });

  // 1. Single-Home Card Data (Only Work Experience and Education keep own sub-items)
  const TITLES = {
  "employer-brand": {
    "title": "LinkedIn Hiring Ads",
    "badge": "Think School · Goodfellows",
    "org": "Think School and Goodfellows",
    "year": "2024–2026",
    "problem": "I worked on talent attraction across Think School and Goodfellows.",
    "did": "Ran LinkedIn hiring ads as part of the wider employer-branding strategy.",
    "moved": "Published hiring communications on LinkedIn.",
    "tags": [
      "Talent Attraction",
      "LinkedIn"
    ],
    "lenses": [
      "all",
      "hrbp"
    ],
    "links": [],
    "url": "",
    "task": "Reach potential candidates through LinkedIn hiring communications.",
    "narrative": [
      "Published LinkedIn hiring ads at Think School and Goodfellows to reach potential candidates as both growing organisations worked on talent attraction. I handled hiring communications alongside their broader employer-branding efforts."
    ]
  },
  "think-school-hiring": {
    "title": "Skill-Based Candidate Assessment",
    "badge": "Think School · Talent Acquisition",
    "org": "Think School",
    "year": "Jan to Apr 2026",
    "problem": "A growing startup needed a structured way to evaluate candidates across business functions.",
    "did": "Screened 250+ profiles across 6+ functions and conducted 50+ interviews using skill-based assessments.",
    "moved": "Shortlisted 25 finalists in four months.",
    "tags": [
      "Talent Acquisition",
      "Assessments"
    ],
    "lenses": [
      "all",
      "hrbp",
      "org"
    ],
    "links": [],
    "url": "",
    "task": "Build a skills-based shortlist and support workforce planning.",
    "narrative": [
      "Shortlisted 25 finalists in four months through structured, competency-based assessments. At Think School, a 15-member startup recruiting across six or more business functions with a particular focus on Product, I screened 250+ profiles and conducted 50+ interviews, using skill-based tests and consistent candidate reviews to support hiring and workforce planning."
    ]
  },
  "goodfellows-onboarding": {
    "title": "Buddy Onboarding",
    "badge": "Goodfellows · Onboarding",
    "org": "Goodfellows India",
    "year": "2024–2025",
    "problem": "A growing workforce needed a supportive, repeatable way to welcome new hires.",
    "did": "Reworked the onboarding process and buddy system, and supported monthly onboarding as HR Executive.",
    "moved": "Supported onboarding for 15–30 staff each month.",
    "tags": [
      "Onboarding",
      "Employee Experience"
    ],
    "lenses": [
      "all",
      "hrbp",
      "org"
    ],
    "links": [],
    "url": "",
    "task": "Redesign onboarding journeys and buddy programmes.",
    "narrative": [
      "Supported the onboarding of 15–30 staff each month as HR Executive, following my work as an HR Intern redesigning onboarding journeys and buddy programmes. With the workforce expanding, I structured orientation and team coordination to help new joiners settle into their roles."
    ]
  },
  "younity-cohort": {
    "title": "Cohort Onboarding & Reviews",
    "badge": "Younity · HR Team Lead",
    "org": "Younity.in",
    "year": "Jul 2023 to Jun 2024",
    "problem": "Remote intern cohorts needed structured onboarding, feedback and coaching.",
    "did": "Managed hiring, onboarding, peer coaching and performance reviews.",
    "moved": "Supported cohorts of 30–40 interns while progressing to HR Team Lead.",
    "tags": [
      "Onboarding",
      "Coaching"
    ],
    "lenses": [
      "all",
      "hrbp",
      "org"
    ],
    "links": [],
    "url": "",
    "task": "Lead onboarding and reviews across the cohort.",
    "narrative": [
      "Led hiring, onboarding, coaching and reviews for monthly remote cohorts of 30–40 interns at Younity. I coordinated day-to-day people operations, provided regular feedback and supported interns' skills and execution, giving each cohort a structured way to develop and track performance as I progressed into the HR Team Lead role."
    ]
  },
  "work-think-school": {
    "title": "Think School · Talent Acquisition Intern",
    "badge": "Mumbai · Jan 2026 to Apr 2026",
    "year": "Jan to Apr 2026",
    "org": "Think School",
    "problem": "A fast-growing, 15-member startup needed structured hiring and foundational people systems.",
    "did": "Screened profiles, ran interviews and skill-based tests, built core HR systems and partnered with founders on workforce planning.",
    "moved": "Shortlisted 25 finalists from 250+ profiles and 50+ interviews in four months.",
    "tags": [
      "Talent Acquisition",
      "Skill Assessments",
      "Workforce Planning"
    ],
    "lenses": [
      "all",
      "org",
      "hrbp",
      "analytics"
    ],
    "url": "https://thethinkschool.com/",
    "links": [
      {
        "label": "Think School Website ↗",
        "href": "https://thethinkschool.com/"
      },
      {
        "label": "IG @thethinkschool ↗",
        "href": "https://www.instagram.com/thethinkschool"
      },
      {
        "label": "IG @thinkschoolinsights ↗",
        "href": "https://www.instagram.com/thinkschoolinsights"
      }
    ],
    "task": "Support talent acquisition, candidate evaluation and team design.",
    "narrative": [
      "At Think School, I supported talent acquisition and organisational development within a 15-member startup, recruiting across six or more functions with a particular focus on Product. Through structured skill-based assessments, I screened 250+ profiles, conducted 50+ interviews and shortlisted 25 finalists in four months.",
      "Working directly with the founders, I also developed reporting structures, clarified team design, built competency frameworks and foundational people processes, and supported workforce planning to align hiring priorities with business expansion."
    ]
  },
  "work-goodfellows": {
    "title": "Goodfellows India · HR Executive & HR Intern",
    "badge": "Mumbai · Exec (Apr–Dec 2025) · Intern (Jun 2024–Mar 2025)",
    "year": "Jun 2024 to Dec 2025",
    "org": "Goodfellows India",
    "problem": "Rapid scaling across nine departments required hiring capacity, reliable HR records and supportive onboarding.",
    "did": "Ran weekly interviews, maintained HR records, created onboarding and buddy journeys, and delivered companionship to senior citizens.",
    "moved": "Supported 67% workforce growth; received Goodfellow of the Month as the first part-time intern to earn it.",
    "tags": [
      "Talent Acquisition",
      "Employee Lifecycle",
      "Onboarding",
      "HR Operations"
    ],
    "lenses": [
      "all",
      "hrbp",
      "analytics",
      "org"
    ],
    "url": "https://www.thegoodfellows.in/",
    "links": [
      {
        "label": "Goodfellows Website ↗",
        "href": "https://www.thegoodfellows.in/"
      },
      {
        "label": "IG @goodfellowsindia ↗",
        "href": "https://www.instagram.com/goodfellowsindia"
      }
    ],
    "task": "Support hiring, employee relations, onboarding and people operations.",
    "narrative": [
      "As HR Executive at Goodfellows India, I supported 67% workforce growth across nine departments, managed employee lifecycle records for 45–75 staff, conducted 25 interviews weekly and onboarded 15–30 people monthly. I built three recruitment dashboards, KPI and performance review frameworks, HR MIS, SOPs, policies, the staff handbook, and team design frameworks; I also co-led structured engagement and employee relations initiatives.",
      "I began as an HR Intern, redesigning onboarding and buddy programmes while delivering 900+ hours of companionship to senior citizens over 18 months. I became the first part-time intern to earn Goodfellow of the Month. The following year's dashboard showed that 40% of interns due to leave chose to extend."
    ]
  },
  "work-younity": {
    "title": "Younity.in · HR Team Lead",
    "badge": "Remote · Jul 2023 to Jun 2024",
    "year": "Jul 2023 to Jun 2024",
    "org": "Younity.in",
    "problem": "Remote cohorts needed structured hiring, onboarding and performance feedback.",
    "did": "Managed hiring and coaching for cohorts of 30–40 interns, reviewed performance and converted leads into sales.",
    "moved": "Earned two promotions in 11 months, generated ₹1.3 lakh+ in direct sales and received eight or more awards.",
    "tags": [
      "HR Team Lead",
      "Intern Onboarding",
      "Performance Coaching",
      "L&D"
    ],
    "lenses": [
      "all",
      "hrbp",
      "org"
    ],
    "url": "https://www.linkedin.com/company/younity-in/about/",
    "links": [
      {
        "label": "Younity on LinkedIn ↗",
        "href": "https://www.linkedin.com/company/younity-in/about/"
      },
      {
        "label": "IG @younity.in ↗",
        "href": "https://www.instagram.com/younity.in"
      }
    ],
    "task": "Lead intern people operations while contributing to business development.",
    "narrative": [
      "Earned two promotions in 11 months, progressing from Business Development and Research Specialist Intern through Management Trainee to HR Team Lead. At Younity, I coordinated monthly remote cohorts of 30–40 interns, managing recruitment, onboarding, coaching, performance tracking, team engagement and regular feedback.",
      "Alongside people leadership, I generated over ₹1.3 lakh in direct sales through lead generation and conversion and earned 8+ awards for sales and people leadership."
    ]
  },
  "edu-mu": {
    "title": "Masters' Union · PGP HR & Organisation Strategy",
    "badge": "Gurugram · 2026 to Present",
    "year": "2026 to Present",
    "org": "Masters' Union",
    "problem": "During the PGP in Human Resources and Organisation Strategy, I took on campus leadership and live company challenges.",
    "did": "As Founding Vice President of the HROS Club, hosted two events and launched the HROS for Better campaign. Participated in one-day live company challenges for Perfora and WOW! Momo, and launched Elencia, a dropshipping brand selling toys for children and adults.",
    "moved": "Selected to pitch to the founder of Perfora on a new product idea, and selected to pitch for WOW! Momo. Generated ₹1.28 lakh in revenue through the dropshipping challenge.",
    "tags": [
      "HR & Organisation Strategy",
      "Founding VP, HROS Club",
      "Live company challenges",
      "Entrepreneurship"
    ],
    "lenses": [
      "all",
      "hrbp",
      "org"
    ],
    "url": "https://mastersunion.org/",
    "links": [
      {
        "label": "mastersunion.org ↗",
        "href": "https://mastersunion.org/"
      },
      {
        "label": "HROS for Better ↗",
        "href": "https://hros4better.lovable.app/"
      }
    ],
    "task": "Apply HR and business strategy to real problem statements and contribute to the student community.",
    "gallery": "bachpana",
    "narrative": [
      "Since 2026, I have been pursuing the Postgraduate Programme in Human Resources and Organisation Strategy at Masters' Union, Gurugram, with a focus on strategic HR partnering, organisation design and people analytics. As Founding Vice President of the HROS Club, I hosted two events and launched the HROS for Better campaign.",
      "Through the one-day live company challenges, I was selected to pitch a new product idea to the founder of Perfora and also selected to pitch for WOW! Momo. In the dropshipping challenge, I launched Elencia, selling toys for children and adults, and generated ₹1.28 lakh in revenue. These experiences allowed me to apply business and people strategy beyond the classroom."
    ]
  },
  "edu-isb": {
    "title": "Indian School of Business · Applied Business Analytics",
    "badge": "Certification · Apr 2026",
    "year": "Apr 2026",
    "org": "Indian School of Business (ISB Online)",
    "problem": "I wanted to complement people-focused work with analytical rigour.",
    "did": "Completed the Applied Business Analytics certification, covering quantitative analysis, regression and data-driven decision-making.",
    "moved": "Achieved a score of 95.43%.",
    "tags": [
      "Applied Business Analytics",
      "Quantitative Analysis"
    ],
    "lenses": [
      "all",
      "analytics"
    ],
    "url": "",
    "links": [],
    "task": "Develop applied business analytics skills.",
    "narrative": [
      "Achieved 95.43% in the Indian School of Business Applied Business Analytics programme, completed in April 2026. To strengthen the quantitative side of my people-focused work, I studied statistical analysis, regression and decision models, developing an applied foundation in evidence-informed business decisions."
    ]
  },
  "edu-kc": {
    "title": "KC College, HSNC University · BMS (Human Resources)",
    "badge": "Mumbai · 2023 to 2025",
    "year": "2023 to 2025",
    "org": "Kishinchand Chellaram College, HSNC University",
    "problem": "During my BMS in HR at KC College, I pursued academics and campus leadership.",
    "did": "Led E-Cell networking with a five-member outreach team, managed alumni outreach and guest coordination, co-curated and hosted entrepreneur-alumni podcasts, served as Secretary of Outreach at IIT NEC, and represented my class and a 40-member BMS contingent.",
    "moved": "Graduated with a 9.96/10 CGPA, consistently ranked in the top five of 250+ students, contributed to Best Department of the Year, and won KC College gold in shot put and discus.",
    "tags": [
      "BMS HR (9.96/10)",
      "Head of Networking at E-Cell",
      "Podcast Co-Host",
      "Athletics Gold"
    ],
    "lenses": [
      "all",
      "hrbp",
      "org"
    ],
    "url": "https://kccollege.edu.in/",
    "links": [
      {
        "label": "kccollege.edu.in ↗",
        "href": "https://kccollege.edu.in/"
      }
    ],
    "task": "Contribute to student outreach, entrepreneurship and the wider college community.",
    "gallery": "ecell",
    "narrative": [
      "Graduated with a 9.96/10 CGPA in Bachelor of Management Studies (Human Resources) at Kishinchand Chellaram College, HSNC University, Mumbai, consistently ranking among the top five of 250+ students across my undergraduate studies. I began my BMS at Shree L.R. Tiwari Degree College in 2022 and continued at KC College from 2023 to 2025.",
      "As Head of Networking at KC College's Entrepreneurship Cell, I led a five-member team developing outreach strategy, coordinating guest speakers and entrepreneur-alumni engagement, and co-curating and hosting the annual alumni podcast series. I also served as Secretary of Outreach at IIT NEC and won gold in shot put and discus at KC College."
    ]
  },
  "edu-toch": {
    "title": "TOC-H (RES) Public School",
    "badge": "Kerala · 2020 to 2022",
    "year": "2020 to 2022",
    "org": "TOC-H (RES) Public School, Punalur",
    "problem": "I studied the CBSE science stream while taking on school leadership.",
    "did": "Led event plans as House Captain of a 200-member house.",
    "moved": "Achieved 87% in Class XII and 94.4% in Class X, and was recognised as Best Outgoing Student.",
    "tags": [
      "Best Outgoing Student",
      "House Captain (200 Members)",
      "CBSE"
    ],
    "lenses": [
      "all"
    ],
    "url": "https://tochpunalur.com/",
    "links": [
      {
        "label": "tochpunalur.com ↗",
        "href": "https://tochpunalur.com/"
      }
    ],
    "task": "Balance academic performance and house responsibilities.",
    "narrative": [
      "Completed CBSE Class XII (Science) with 87% and Class X with 94.4% at TOC-H (RES) Public School, Punalur, Kerala, and received Best Outgoing Student recognition for academics, leadership and extracurricular achievements. As House Captain, I led event plans for a 200-member house, supporting representation and performance in school competitions."
    ]
  },
  "edu-jhu": {
    "title": "Johns Hopkins University · Psychological First Aid & RAPID",
    "badge": "Certification · Aug 2024",
    "year": "Aug 2024",
    "org": "Johns Hopkins University",
    "problem": "I wanted to strengthen my understanding of empathetic support in people-facing roles.",
    "did": "Completed the Johns Hopkins University training.",
    "moved": "Completed the certification in August 2024.",
    "tags": [
      "Psychological First Aid",
      "RAPID Model",
      "Employee Support"
    ],
    "lenses": [
      "all",
      "hrbp"
    ],
    "url": "",
    "links": [],
    "task": "Learn the principles of Psychological First Aid and the RAPID model.",
    "narrative": [
      "Completed Psychological First Aid and RAPID Model training from Johns Hopkins University in August 2024 to develop a stronger understanding of empathetic support in people-facing roles. The programme covered rapport and reflective listening, assessment, prioritisation, intervention and disposition."
    ]
  },
  "goodfellows-funnel": {
    "title": "Recruitment Funnel Intelligence (3 Dashboards)",
    "badge": "Goodfellows · People Analytics",
    "year": "2024 to 2025",
    "org": "Goodfellows India",
    "problem": "Interviews produced candidate notes at every stage, but leadership lacked visibility into stage drop-offs and rejection drivers.",
    "did": "Built three recruitment dashboards: first in my second week after joining, again at the end of 2024, and at the end of 2025. Tracked conversions by stage and weighted candidate rejection reasons.",
    "moved": "Replaced fragmented interview tracking with structured stage-conversion reporting.",
    "tags": [
      "Recruitment Analytics",
      "3 Dashboards",
      "Pipeline Diagnostics"
    ],
    "lenses": [
      "all",
      "analytics",
      "hrbp"
    ],
    "url": "",
    "links": [],
    "task": "Create a structured reporting system for funnel conversions and rejection reasons.",
    "narrative": [
      "At Goodfellows, candidate notes were collected at every interview stage, but leadership lacked visibility into drop-off ratios and why candidates were rejected. To turn those records into useful hiring intelligence, I created three recruitment dashboards: in my second week after joining, at the end of 2024, and at the end of 2025. I tracked conversion rates at each stage and weighted rejection reasons, replacing fragmented tracking with structured stage-conversion reporting."
    ]
  },
  "goodfellows-retention": {
    "title": "Engagement Initiative · Intern Journal & One-on-Ones",
    "badge": "Goodfellows · Employee Relations",
    "year": "2024 to 2025",
    "org": "Goodfellows India",
    "problem": "Intern cohorts were routinely leaving at the end of fixed six-month stints.",
    "did": "Headed employee relations and co-ran an initiative with the Head of HR pairing regular one-on-ones with structured reflection journals.",
    "moved": "The following year’s dashboard showed that 40% of interns due to leave at the end of their six-month internship chose to extend.",
    "tags": [
      "Employee Relations",
      "Engagement Initiative",
      "One-on-Ones"
    ],
    "lenses": [
      "all",
      "hrbp",
      "analytics"
    ],
    "url": "",
    "links": [],
    "task": "Understand employee concerns and support intern engagement.",
    "narrative": [
      "At Goodfellows, interns routinely left after their fixed six-month stints. As part of employee relations, I worked with the Head of HR on regular one-on-ones and structured reflection journals to understand concerns and strengthen engagement. The following year's dashboard showed that 40% of interns due to leave at the end of their six-month internship chose to extend."
    ]
  },
  "motivation-study": {
    "title": "What Motivates Young Startup Talent",
    "badge": "Primary Quantitative Research · KC College",
    "year": "2025",
    "org": "KC College (Primary Research Study)",
    "problem": "Early startups often rely on assumptions about what engages young professionals.",
    "did": "Designed and conducted a study of 75 respondents aged 18–35 in Mumbai startups using Likert surveys, Pearson correlation, multiple regression and qualitative theme coding.",
    "moved": "Intrinsic motivation showed R = 0.5135 (R² = 26.37%, p < 0.00001) compared with extrinsic motivation at R = 0.2891 (R² = 8.36%). Recognition (51%), career growth (47%) and work-life balance (41%) emerged as leading themes. These are associations, not causal effects.",
    "tags": [
      "People Analytics",
      "Linear Regression",
      "75 Respondents"
    ],
    "lenses": [
      "all",
      "analytics",
      "hrbp"
    ],
    "url": "Ashwini_Pillai_75_Respondent_Study.pdf",
    "links": [
      {
        "label": "Read Full 92-Page Study PDF ↗",
        "href": "Ashwini_Pillai_75_Respondent_Study.pdf"
      }
    ],
    "task": "Investigate associations between intrinsic and extrinsic motivation and engagement.",
    "narrative": [
      "Investigated what motivates young professionals in Mumbai startups through a primary mixed-method study of 75 respondents aged 18–35. To examine assumptions about engagement, I designed Likert-scale surveys, ran Pearson correlation and multiple regression analyses, and coded qualitative responses.",
      "Intrinsic motivation had a stronger association with engagement (R = 0.5135; R² = 26.37%; p < 0.00001) than extrinsic motivation (R = 0.2891; R² = 8.36%). Recognition (51%), career growth (47%) and work-life balance (41%) emerged as leading themes. These are associations, not causal effects."
    ]
  },
  "think-school-org": {
    "title": "Reporting Lines & Core HR Systems",
    "badge": "Think School · Org Design & Systems",
    "year": "Jan to Apr 2026",
    "org": "Think School",
    "problem": "A fast-moving 15-member startup lacked formal reporting clarity and written competency rubrics.",
    "did": "Developed team design, reporting structures, competency frameworks, skill-based assessments and HR workflows.",
    "moved": "Established reporting structures and repeatable HR systems for the team.",
    "tags": [
      "Org Design",
      "Reporting Lines",
      "Core HR Systems"
    ],
    "lenses": [
      "all",
      "org",
      "hrbp"
    ],
    "url": "",
    "links": [],
    "task": "Work with the founders to establish foundational people systems.",
    "narrative": [
      "Established reporting structures and foundational HR systems for Think School's 15-member startup team. As roles evolved across Product, Marketing and Operations, I worked directly with founders to clarify team design and ownership, build competency frameworks and skill-based assessments, and develop performance management workflows and core HR processes aligned with workforce planning."
    ]
  },
  "goodfellows-handbook": {
    "title": "Handbook, KPI Frameworks, SOPs & MIS Systems",
    "badge": "Goodfellows · People Systems",
    "year": "2024 to 2025",
    "org": "Goodfellows India",
    "problem": "Growing teams needed clear expectations, policies and consistent people processes.",
    "did": "Authored the employee handbook, HR policies, SOPs, KPI frameworks, review systems, HR MIS dashboards and team design frameworks.",
    "moved": "Delivered a unified people documentation and KPI review framework.",
    "tags": [
      "Staff Handbook",
      "KPI Frameworks",
      "SOPs",
      "HR MIS Dashboards"
    ],
    "lenses": [
      "all",
      "org",
      "hrbp"
    ],
    "url": "",
    "links": [],
    "task": "Standardise documentation and performance reviews across departments.",
    "narrative": [
      "Created a unified people documentation and KPI review framework for Goodfellows as its teams grew across nine departments. I authored the employee handbook, HR policies, SOPs and performance framework, and built KPI review systems, HR MIS dashboards and team design frameworks to standardise expectations and support evidence-informed performance decisions for 45–75 staff."
    ]
  },
  "piece-by-piece": {
    "title": "Piece by Piece · Collaborative Mystery Game",
    "badge": "Side Build · Live Game",
    "year": "2026",
    "org": "Live Interactive Build",
    "problem": "I explored how communication could drive a collaborative mystery experience.",
    "did": "Designed game mechanics, dialogue flow and live interactive state.",
    "moved": "Shipped a playable game on AI Studio.",
    "tags": [
      "Game Design",
      "UX",
      "Interactive"
    ],
    "lenses": [
      "all"
    ],
    "url": "https://piece-by-piece.ai.studio/",
    "links": [
      {
        "label": "Play Piece by Piece ↗",
        "href": "https://piece-by-piece.ai.studio/"
      }
    ],
    "task": "Create an interactive asymmetric mystery game.",
    "narrative": [
      "Designed and shipped Piece by Piece, a playable collaborative mystery game on AI Studio, to explore how a digital product could encourage people to put their phones down and talk to each other. I developed the game mechanics, dialogue flow and live interactive state so face-to-face communication and listening are central to advancing the story."
    ]
  },
  "nxt-ai": {
    "title": "NXT · Executive Intelligence Interface",
    "badge": "Side Build · Work in Progress",
    "year": "2026",
    "org": "Product Experiment",
    "problem": "I was exploring how executive workflows could support operational clarity.",
    "did": "Designed and shipped live interface iterations.",
    "moved": "The product is live and continues to evolve.",
    "tags": [
      "Product Build",
      "Work in Progress"
    ],
    "lenses": [
      "all"
    ],
    "url": "https://nxt-ai.me/",
    "links": [
      {
        "label": "Open nxt-ai.me ↗",
        "href": "https://nxt-ai.me/"
      }
    ],
    "task": "Prototype an executive intelligence interface.",
    "narrative": [
      "Designed and shipped live iterations of NXT, an executive intelligence interface, to explore how executive workflows might support operational clarity. The product is live and remains a work in progress."
    ]
  },
  "local-lens": {
    "title": "LocalLens India · Travel & Discovery Planner",
    "badge": "Side Build · Shipped",
    "year": "2026",
    "org": "Web Product",
    "problem": "I wanted to spotlight lesser-known places and custom routes.",
    "did": "Designed curated city flows and responsive itinerary cards.",
    "moved": "Shipped the LocalLens India web app.",
    "tags": [
      "Product Design",
      "Travel",
      "Web App"
    ],
    "lenses": [
      "all"
    ],
    "url": "https://local-lens-india-me.lovable.app/",
    "links": [
      {
        "label": "Open LocalLens India ↗",
        "href": "https://local-lens-india-me.lovable.app/"
      }
    ],
    "task": "Create a local-first travel discovery experience.",
    "narrative": [
      "Shipped LocalLens India, a local-first travel discovery planner designed to spotlight lesser-known places and custom routes. I developed curated city flows and responsive itinerary cards to make it easier to explore a destination."
    ]
  },
  "beyond-stage": {
    "title": "Public Speaking & Live Hosting",
    "badge": "Beyond Work · Stage",
    "year": "Ongoing",
    "org": "Stage & Events",
    "problem": "I have taken on speaking and hosting opportunities on campus and on stage.",
    "did": "Hosted events, moderated panels and took part in public speaking.",
    "moved": "Built experience leading rooms and engaging live audiences.",
    "tags": [
      "Public Speaking",
      "Hosting",
      "Moderation"
    ],
    "lenses": [
      "all"
    ],
    "img": "assets/me/candid-3-stage.jpg",
    "url": "",
    "links": [],
    "task": "Communicate clearly and facilitate live events.",
    "narrative": [
      "I have developed my public speaking and live hosting experience through campus and stage opportunities, hosting events and moderating panels. Leading rooms and engaging audiences has helped me build confidence in communicating clearly and facilitating conversations."
    ]
  },
  "beyond-running": {
    "title": "Wesness 5K & Athletics",
    "badge": "Beyond Work · Sports",
    "year": "School & College",
    "org": "Sports & Endurance",
    "problem": "I participated in competitive sports throughout school and college.",
    "did": "Competed in shot put, discus, netball and basketball, and completed the Wesness 5K.",
    "moved": "Won KC College gold in shot put and discus, earned district and state medals and served as school basketball Vice Captain.",
    "tags": [
      "Wesness 5K",
      "Shot Put & Discus Gold",
      "Netball & Basketball"
    ],
    "lenses": [
      "all"
    ],
    "img": "assets/me/candid-1-running.jpg",
    "url": "",
    "links": [],
    "task": "Develop athletic skill, endurance and team discipline.",
    "narrative": [
      "My sporting journey spans district- and state-level shot put and discus medals, gold in both events at KC College, representation of Kollam district at Kerala State Sub-Junior Netball, school basketball Vice Captain and completing the Wesness 5K. Across individual and team sports, I have pursued athletic skill, endurance and team discipline."
    ]
  },
  "beyond-dance": {
    "title": "Kala · Classical Dance & Stage Craft",
    "badge": "Beyond Work · Arts",
    "year": "Ongoing",
    "org": "Bharatanatyam & Theatre",
    "problem": "Classical dance and theatre have been a long-running part of my life.",
    "did": "Trained in Bharatanatyam, performed on stage and participated in acting and cultural showcases.",
    "moved": "Sustained an artistic practice across dance and theatre.",
    "tags": [
      "Bharatanatyam",
      "Acting",
      "Cultural Awards"
    ],
    "lenses": [
      "all"
    ],
    "img": "assets/me/candid-2-bharatanatyam.jpg",
    "url": "",
    "links": [],
    "task": "Develop artistic expression and stage craft.",
    "narrative": [
      "Years of Bharatanatyam training and stage performance have shaped my artistic practice. Beyond classical dance, I have explored acting, theatre, music and cultural showcases, earning cultural awards and developing my creative expression."
    ]
  },
  "employer-brand-strategy": {
    "title": "Employer Brand Strategy",
    "badge": "Think School · Goodfellows",
    "org": "Think School and Goodfellows",
    "year": "2024–2026",
    "problem": "I worked on talent attraction across Think School and Goodfellows.",
    "did": "Worked on employer-branding strategy across Think School and Goodfellows alongside hiring communications.",
    "moved": "Contributed employer-branding work to the talent-attraction effort.",
    "tags": [
      "Talent Attraction",
      "Employer Branding"
    ],
    "lenses": [
      "all",
      "hrbp"
    ],
    "links": [],
    "url": "",
    "task": "Present the organisations as places to work as part of talent attraction.",
    "narrative": [
      "At Think School and Goodfellows, I worked on how the organisations presented themselves to prospective employees. Alongside LinkedIn hiring communications, I contributed to their employer-brand positioning to support talent attraction in early-stage teams."
    ]
  },
  "edu-lrt": {
    "title": "Shree L.R. Tiwari Degree College · BMS",
    "badge": "2022 to 2023",
    "year": "2022 to 2023",
    "org": "Shree L.R. Tiwari Degree College",
    "tags": [
      "Bachelor of Management Studies",
      "Class Representative",
      "Assistant Contingent Leader"
    ],
    "links": [],
    "url": "",
    "lenses": [
      "all"
    ],
    "narrative": [
      "I began my Bachelor of Management Studies in 2022 at Shree L.R. Tiwari Degree College, before continuing at KC College in 2023. As Class Representative and Assistant Contingent Leader, I led engagement initiatives for a 40-member BMS contingent, contributing to the Best Department of the Year recognition."
    ]
  }
};

  const gate = null;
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

  let activeView = "home";
  function setNavTab(target) {
    activeView = target;
    if (target === "mylist") document.getElementById("profileMenu")?.classList.remove("is-open");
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
      if(target === "mylist") myListRow?.scrollIntoView({behavior: RM ? "auto" : "smooth",block:"start"}); else window.scrollTo({ top: target === "home" ? 0 : 420, behavior: RM ? "auto" : "smooth" });
    });
  });

  // Top-left "ASHWINI" acts as "Back to Portfolio View" / Home reset button
  const wordmark = document.querySelector(".nf-wordmark");
  if (wordmark) {
    wordmark.addEventListener("click", (e) => {
      e.preventDefault();
      closeInfoModal();
      closePlayer();
      if (notifMenu) { notifMenu.classList.remove("is-open"); notifBtn?.setAttribute("aria-expanded","false"); }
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
    document.dispatchEvent(new CustomEvent("portfolio-search", {detail:query}));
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
      notifMenu.classList.toggle("is-open"); notifBtn.setAttribute("aria-expanded",String(notifMenu.classList.contains("is-open")));
    });
  }
  if (profileMenuBtn && profileMenu) {
    profileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (notifMenu) { notifMenu.classList.remove("is-open"); notifBtn?.setAttribute("aria-expanded","false"); }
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
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = btn.getAttribute("data-jump-target");
      if (notifMenu) { notifMenu.classList.remove("is-open"); notifBtn?.setAttribute("aria-expanded","false"); }
      setNavTab("home");
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    });
  });

  document.addEventListener("click", () => {
    if (notifMenu) { notifMenu.classList.remove("is-open"); notifBtn?.setAttribute("aria-expanded","false"); }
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
      el.tabIndex=0;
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

    const activeTab = activeView;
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

    if (e.target.closest("a, [data-gallery]")) return;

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
  const mTask = document.getElementById("mTask");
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
  let previousModalFocus = null;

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
    previousModalFocus = document.activeElement;
    mTitle.textContent = s.title;
    mMeta.textContent = s.badge && s.badge.includes(s.year) ? s.badge : `${s.year} · ${s.badge}`;

    const narrative = document.getElementById("mNarrative");
    narrative.replaceChildren();
    (s.narrative || [s.problem, s.task, s.did, s.moved].filter(Boolean)).forEach(text => {
      const p=document.createElement("p"); p.textContent=text; narrative.append(p);
    });
    const galleryBtn=document.getElementById("mGallery");
    if(galleryBtn){galleryBtn.hidden=!s.gallery;galleryBtn.dataset.gallery=s.gallery||"";galleryBtn.textContent=id==="edu-kc"?"View E-Cell photos":"View dropshipping challenge photos";}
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
    if(previousModalFocus?.isConnected) previousModalFocus.focus({preventScroll:true});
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

  function closePlayer() {}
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
    if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
      closeInfoModal();
      closePlayer();
    }
  });
})();

