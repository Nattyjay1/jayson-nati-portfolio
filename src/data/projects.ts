import type { Project } from "../types/project";

export const projects: Project[] = [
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

    featured: true,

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
  

  {
    slug: "factrack",
    title: "FACTRACK",
    category: "Software Development",

    shortDescription:
      "A faculty performance and records management system built with Django.",

    description:
      "A database-driven web application designed to manage faculty records, evaluations, administrative workflows, and related academic processes.",

    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "Bootstrap",
    ],

    featured: true,

    public: true,

    status: "In Development",

    highlights: [
      "Role-based access control",
      "Database-driven workflows",
      "CRUD operations",
      "Validation",
      "Reporting",
      "Automated testing",
    ],
  },
];