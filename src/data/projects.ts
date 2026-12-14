import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    slug: "microsoft-365-security-assessment",
    title: "Microsoft 365 Security Assessment, Remediation & Automation",
    category: "Cybersecurity",
    shortDescription: "MSP-style Microsoft 365 personal lab covering identity security, email protection, risk assessment, targeted remediation and PowerShell validation. Follow-up Secure Score: 57.35% (from 37.44%).",
    description: "An independent security posture and gap assessment of a dedicated Microsoft 365 Business Premium trial tenant, conducted December 3–8, 2026. Reviewed Microsoft Entra ID, administrative privileges, authentication policies, Defender email security and Configuration Analyzer findings. Targeted remediation of four default inbound anti-spam settings reduced outstanding standard recommendations from 18 to 14 (22.22%); all four settings passed live Exchange Online PowerShell validation. Secure Score initially remained at 37.44% (79/211), then reached 57.35% (156/272) in the December 8 follow-up, an observed increase of 19.91 percentage points. Analysis of 75 history events identified seven recorded completions worth 27 points and 68 applicability events. Because the scoring basis changed, the full increase cannot be attributed solely to manual remediation. This was a personal lab, not a production client engagement.",
    technologies: [
      "Microsoft 365",
      "Microsoft Entra ID",
      "Microsoft Defender",
      "PowerShell",
      "Exchange Online",
      "Microsoft Graph",
      "Microsoft Excel"
    ],
    image: "/images/projects/microsoft-365-security-assessment/secure-score-after.webp",
    gallery: [
      "/images/projects/microsoft-365-security-assessment/secure-score-after.webp",
      "/images/projects/microsoft-365-security-assessment/secure-score-before.webp",
      "/images/projects/microsoft-365-security-assessment/secure-score-history.webp",
      "/images/projects/microsoft-365-security-assessment/entra-id.webp",
      "/images/projects/microsoft-365-security-assessment/configuration-before.webp",
      "/images/projects/microsoft-365-security-assessment/configuration-after.webp",
      "/images/projects/microsoft-365-security-assessment/powershell-validation.webp"
    ],
    galleryCaptions: {
      "/images/projects/microsoft-365-security-assessment/secure-score-after.webp": "Follow-up Secure Score: 57.35% (156/272), December 8, 2026",
      "/images/projects/microsoft-365-security-assessment/secure-score-before.webp": "Original Secure Score: 37.44% (79/211)",
      "/images/projects/microsoft-365-security-assessment/secure-score-history.webp": "Secure Score history and recommendation scoring activity",
      "/images/projects/microsoft-365-security-assessment/entra-id.webp": "Microsoft Entra ID administrative role review",
      "/images/projects/microsoft-365-security-assessment/configuration-before.webp": "Original Configuration Analyzer: 18 standard recommendations",
      "/images/projects/microsoft-365-security-assessment/configuration-after.webp": "Immediate post-remediation: 14 standard recommendations",
      "/images/projects/microsoft-365-security-assessment/powershell-validation.webp": "Exchange Online PowerShell: four of four targeted settings passed"
    },
    github: "https://github.com/Nattyjay1/microsoft-365-security-assessment",
    resources: [
      {
        label: "Original Security Assessment Report (PDF)",
        url: "https://github.com/Nattyjay1/microsoft-365-security-assessment/blob/main/06-Final-Report/Security-Assessment-Report.pdf"
      },
      {
        label: "December 8 Follow-Up Assessment",
        url: "https://github.com/Nattyjay1/microsoft-365-security-assessment/blob/main/06-Final-Report/Follow-Up-Security-Assessment-2026-12-08.md"
      }
    ],
    featured: true,
    public: true,
    status: "Completed",
    results: [
      {
        value: "57.35%",
        label: "Follow-up Secure Score",
        detail: "156/272 points on December 8, 2026"
      },
      {
        value: "+19.91 pp",
        label: "Observed Secure Score increase",
        detail: "37.44% to 57.35%; scoring basis changed"
      },
      {
        value: "22.22%",
        label: "Configuration recommendation reduction",
        detail: "18 to 14 during original remediation"
      },
      {
        value: "4/4",
        label: "Validated anti-spam settings",
        detail: "Live Exchange Online PowerShell checks"
      },
      {
        value: "75",
        label: "Secure Score history events reviewed",
        detail: "7 recorded completions, 68 applicability events"
      },
      {
        value: "4",
        label: "PowerShell scripts executed",
        detail: "Original assessment and validation"
      }
    ],
    resultsNote: "Secure Score is a posture indicator, not a measure of breach probability. The follow-up increase reflects recorded completions and applicability changes; the original Configuration Analyzer results were not reassessed on December 8. Individual MFA registration and effective recipient coverage remain unverified.",
    highlights: [
      "Identity and access management review: privileged roles, authentication policies, Security Defaults and MFA sign-in events",
      "Risk prioritization and documented security configuration gaps",
      "Targeted anti-spam policy hardening: high-confidence spam and phishing quarantine, bulk threshold of 6, and 30-day quarantine retention",
      "Live PowerShell validation of all four targeted policy settings",
      "Microsoft Graph PowerShell export of an anonymized directory inventory",
      "Follow-up Secure Score history analysis and distinction between scoring events and verified manual remediation",
      "Evidence register, security control checklist, risk register, remediation plan and assessment reports"
    ]
  },

  {
    slug: "factrack",
    title: "FACTRACK",
    category: "Software Development",

    shortDescription:
      "A Django-based Faculty Assessment and Compliance Tracking Dashboard with four evaluation modules, supervisor compliance monitoring, role-aware workflows and PDF reporting.",

    description:
      "FACTRACK (Faculty Assessment and Compliance Tracking Dashboard) is a web application designed to digitize faculty assessment and academic compliance workflows. The current implementation includes Classroom Observation (F-004), Peer Evaluation (F-057), Co-Curricular Evaluation (F-008a) and Faculty Self Evaluation (F-008b), with 90 assessment criteria across the four modules. Its supervisor dashboard monitors assigned faculty, assessment status and completion percentages by academic year and semester, with faculty search and CSV export. The system includes role- and assignment-based access checks, automated rating calculations, acknowledgment and signing workflows, stored signature snapshots, record status history, and template-based PDF generation for three evaluation modules. The source includes automated tests for authentication, data validation, access restrictions and assessment workflows. The application is deployed on Railway with PostgreSQL and GitHub-based automatic deployment. Additional modules and comprehensive runtime verification remain in development. The deployed application requires authorized sign-in; public demo credentials are not provided.",

    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "Bootstrap",
      "JavaScript",
      "PyMuPDF",
      "pytest",
      "Railway",
    ],

    image: "/images/projects/factrack/cover.webp",

    gallery: [
      "/images/projects/factrack/cover.webp",
      "/images/projects/factrack/login.webp",
      "/images/projects/factrack/classroom-observation-list.webp",
      "/images/projects/factrack/classroom-observation-form.webp",
      "/images/projects/factrack/classroom-observation-detail.webp",
      "/images/projects/factrack/peer-evaluation.webp",
      "/images/projects/factrack/co-curricular-evaluation.webp",
      "/images/projects/factrack/faculty-self-evaluation.webp",
      "/images/projects/factrack/pdf-report.webp",
    ],

    galleryCaptions: {
      "/images/projects/factrack/cover.webp": "Supervisor dashboard with faculty compliance and assessment completion monitoring",
      "/images/projects/factrack/login.webp": "FACTRACK sign-in interface",
      "/images/projects/factrack/classroom-observation-list.webp": "Classroom Observation (F-004) records, filters, ratings and statuses",
      "/images/projects/factrack/classroom-observation-form.webp": "Classroom Observation (F-004) assessment form",
      "/images/projects/factrack/classroom-observation-detail.webp": "Classroom Observation (F-004) assessment detail and rating results",
      "/images/projects/factrack/peer-evaluation.webp": "Peer Evaluation (F-057) interface",
      "/images/projects/factrack/co-curricular-evaluation.webp": "Co-Curricular Evaluation (F-008a) interface",
      "/images/projects/factrack/faculty-self-evaluation.webp": "Faculty Self Evaluation (F-008b) interface",
      "/images/projects/factrack/pdf-report.webp": "Generated faculty assessment PDF report",
    },

    github: "https://github.com/Nattyjay1/FACTRACK/tree/feature/classroom-signature-snapshots",

    resources: [
      {
        label: "Deployed Application (Sign-in Required)",
        url: "https://factrack-production.up.railway.app/accounts/login/",
      },
    ],

    featured: true,

    public: true,

    status: "In Development",

    highlights: [
      "Four digitized faculty assessment modules with 90 rating criteria",
      "Supervisor compliance dashboard with academic year and semester filtering, faculty search, status summaries and completion tracking",
      "Administrator, supervisor and faculty roles with assignment-based record access checks",
      "Automated rating calculations and validation of assessment records",
      "Faculty acknowledgment and supervisor confirmation workflows with stored signature snapshots",
      "Peer evaluator identity protection and confidential self-evaluation access rules",
      "Record status history and classroom observation amendment tracking",
      "Individual and combined PDF generation for Classroom Observation, Peer Evaluation and Faculty Self Evaluation",
      "CSV export of visible faculty compliance records",
      "PostgreSQL-backed relational data models and Railway deployment from GitHub",
      "Automated test coverage authored for authentication, validation, permissions and evaluation workflows; execution results not yet verified",
    ],
  },

  {
    slug: "unified-access-portal",

    title: "Unified Access Portal",

    category: "Software Development",

    shortDescription:
      "A Django-based academic portal that centralizes access to institutional services while providing role-based dashboards, student monitoring, analytics, reporting, and academic support tools.",

    description:
      "The Unified Access Portal is a Django-based academic management prototype designed to provide a centralized access point for selected institutional systems and services. Existing platforms such as E-GMS and MAAP SEAS remain separate institutional systems; the portal provides a unified access layer around them while adding custom functionality including role-based dashboards, student risk monitoring, grade and attendance analytics, faculty evaluation summaries, reports, learning materials, and academic monitoring tools.",

    technologies: [
      "Python",
      "Django",
      "SQLite",
      "Bootstrap",
      "Chart.js",
      "HTML/CSS",
    ],

    image:
      "/images/projects/unified-access-portal/cover.webp",

    gallery: [
      "/images/projects/unified-access-portal/cover.webp",
      "/images/projects/unified-access-portal/unified-access.webp",
      "/images/projects/unified-access-portal/faculty-dashboard.webp",
      "/images/projects/unified-access-portal/student-analytics.webp",
      "/images/projects/unified-access-portal/reports.webp",
      "/images/projects/unified-access-portal/lesson-materials.webp",
    ],

    github:
      "https://github.com/Nattyjay1/maap_portal",

    demo:
      "https://jaynats.pythonanywhere.com",

    featured: true,

    public: true,

    status: "Completed",

    highlights: [
      "Role-based dashboards for administrators, supervisors, and faculty",
      "Centralized access point for selected existing institutional systems and services",
      "Student performance and risk monitoring using grade and attendance data",
      "Individual student analytics with risk classification and advisory recommendations",
      "Faculty-specific class, grade, attendance, and student monitoring workflows",
      "Faculty evaluation analytics and self-evaluation functionality",
      "Printable department and student progress reports",
      "Lesson and learning-material management with file uploads and external resource links",
      "Dashboard analytics for department health, faculty submission progress, student risk, grades, and attendance",
    ],
  },

  {
    slug: "dps-complaint-tracking",

    title: "DPS Complaint Tracking",

    category: "Software Development",

    shortDescription:
      "A web-based complaint tracking system for recording, monitoring, prioritizing, and resolving public service complaints with SLA-based status tracking.",

    description:
      "DPS Complaint Tracking is a web-based complaint management system designed to support the complete complaint lifecycle, from initial submission through resolution. The system provides complaint registration, searchable and filterable records, priority classification, status updates, SLA monitoring, target resolution dates, overdue tracking, dashboard summaries, and printable resolved-complaint reports. A dedicated recruiter demo account is available through the deployed application.",

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "Railway",
    ],

    image:
      "/images/projects/dps-complaint-tracking/cover.webp",

    gallery: [
      "/images/projects/dps-complaint-tracking/cover.webp",
      "/images/projects/dps-complaint-tracking/log-complaint.webp",
      "/images/projects/dps-complaint-tracking/complaint-list.webp",
      "/images/projects/dps-complaint-tracking/complaint-detail.webp",
      "/images/projects/dps-complaint-tracking/resolved-report.webp",
    ],

    github:
      "https://github.com/Nattyjay1/dps-complaint-tracking-system",

    demo:
      "https://web-production-eedaa.up.railway.app",

    featured: false,

    public: true,

    status: "Completed",

    highlights: [
      "Dashboard showing total, received, in-progress, resolved, high-priority, overdue, and SLA-based complaint metrics",
      "Complaint registration workflow with citizen information, complaint type, location, and detailed description",
      "Searchable and filterable complaint list by status, complaint type, priority, complaint ID, or citizen name",
      "Priority classification and complaint status monitoring",
      "SLA tracking with target resolution dates and overdue indicators",
      "Detailed complaint view with status-update workflow and required change reasons",
      "Resolved complaint reporting with SLA information and printable reports",
      "Deployed recruiter-accessible demonstration environment",
    ],
  },
];
