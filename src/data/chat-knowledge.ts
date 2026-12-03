/**
 * Structured knowledge base for the on-site chat assistant.
 * Everything here is copied from real site data (resume + blog
 * frontmatter in content/), so the assistant never invents facts.
 */

export interface ChatBlog {
  slug: string;
  title: string;
  summary: string;
  keywords: string[];
}

export interface ChatProject {
  name: string;
  shortName: string;
  description: string;
  technologies: string[];
  facts: string[];
  href: string;
  blogSlugs: string[];
}

export const CHAT_PROFILE = {
  name: "Trần Anh Tuấn",
  role: "Fullstack Developer",
  codingSince: 2022,
  location: "Hanoi Capital Region, Vietnam",
  email: "davetranxx@gmail.com",
  github: "https://github.com/atdav3",
  linkedin: "https://www.linkedin.com/in/tuanat/",
  availability:
    "Open to full-time roles and freelance projects. The fastest way to reach him is email.",
};

export const SKILL_GROUPS: Record<string, string[]> = {
  Web: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Tailwind CSS",
    "Motion",
    "REST API",
  ],
  Desktop: ["C#", ".NET", "WinForms", "Java", "Java Swing", "Crystal Reports"],
  Database: ["SQL Server", "ADO.NET", "Postgres"],
  Mobile: ["Flutter", "Dart", "Firebase"],
  Tools: ["Docker", "Git"],
};

export const CHAT_PROJECTS: ChatProject[] = [
  {
    name: "CafeManagement - Coffee Shop Management System",
    shortName: "CafeManagement",
    description:
      "Coffee shop management system (POS, tables, kitchen queue, inventory, reporting) in C# WinForms on .NET Framework 4.8 and SQL Server, using ADO.NET stored procedures only and a GUI-BUS-DAL-DTO architecture.",
    technologies: ["C#", "WinForms", ".NET", "SQL Server", "ADO.NET", "Crystal Reports"],
    facts: [
      "Database-driven role-based access control for 5 roles (Admin, Manager, Cashier, Barista, Waiter), enforced in both the GUI and the business layer",
      "7 Crystal Reports verified against the real database",
      "Stock is only deducted on full payment; transactions keep sales and stock consistent",
    ],
    href: "https://github.com/atdav3/CoffeManagement",
    blogSlugs: [
      "winforms-gui-bus-dal-dto-architecture",
      "sql-server-stored-procedures",
      "ado-net-without-an-orm",
      "role-based-access-control-desktop-apps",
      "crystal-reports-net-framework",
    ],
  },
  {
    name: "VocabGo - English Vocabulary Learning App",
    shortName: "VocabGo",
    description:
      "Flutter web app for learning English vocabulary, deployed on Firebase Hosting and optimized from a failing PageSpeed run (NO_LCP error) to a mobile score of 65 with a WebAssembly build.",
    technologies: ["Flutter", "Dart", "Firebase"],
    facts: [
      "PageSpeed mobile score 65 after switching to a Wasm build (main.dart.wasm 2.85 MB vs 3.44 MB JS)",
      "A CSP missing gstatic in connect-src once froze the app on its splash screen - fixed and verified live in a real browser",
      "Immutable one-year caching for JS/Wasm/fonts, no-cache for HTML and service worker",
    ],
    href: "https://vocabgo-c37af.web.app",
    blogSlugs: [
      "flutter-web-performance-wasm",
      "firebase-hosting-headers-caching-csp",
      "pagespeed-lighthouse-report-guide",
    ],
  },
  {
    name: "NHLand - Real Estate Website",
    shortName: "NHLand",
    description:
      "Real-estate website for the Vietnamese market (Next.js, React, Motion, Tailwind CSS) with a mobile experience designed separately from desktop: horizontal listing cards, swipe galleries and a floating contact bar.",
    technologies: ["Next.js", "React", "Motion", "Tailwind CSS", "TypeScript"],
    facts: [
      "Mobile layout was deliberately built apart from desktop after several review rounds on a real phone",
      "Motion-based animations: scroll progress, 3D swivel cards, layout transitions",
    ],
    href: "#projects",
    blogSlugs: [
      "building-nhland-real-estate-website",
      "nextjs-app-router-patterns",
      "smooth-animations-with-motion",
    ],
  },
  {
    name: "BIDV Bank Account Management",
    shortName: "BIDV Bank Account Management",
    description:
      "Solo OOP final project: a BIDV bank account management system in Java (JDK 21) with a six-tab Swing GUI - payment accounts with overdraft and savings accounts with term interest, customers, transactions, statements and statistics.",
    technologies: ["Java", "Java Swing"],
    facts: [
      "Abstract account model shared by payment and savings accounts",
      "Automated tests passing 16/16 and 17/17 across the two build stages",
    ],
    href: "#projects",
    blogSlugs: [
      "java-oop-abstract-classes-banking-example",
      "swing-gui-that-does-not-look-dated",
    ],
  },
];

export const CHAT_BLOGS: ChatBlog[] = [
  {
    slug: "ado-net-without-an-orm",
    title: "ADO.NET Without an ORM: When and Why",
    summary: "Why CafeManagement uses raw ADO.NET with stored procedures instead of an ORM, and what that control buys over boilerplate.",
    keywords: ["ado.net", "orm", "sql server", "stored procedure", "c#", ".net", "database", "entity framework"],
  },
  {
    slug: "building-a-modern-portfolio-with-nextjs",
    title: "Building a Modern Portfolio with Next.js",
    summary: "How this portfolio was rebuilt on Next.js with the App Router, a single config file, MDX blogging, shadcn/ui and Magic UI.",
    keywords: ["next.js", "portfolio", "app router", "mdx", "shadcn"],
  },
  {
    slug: "building-nhland-real-estate-website",
    title: "What I Learned Building a Real-Estate Website",
    summary: "NHLand taught me mobile needs its own design, not a squeezed desktop layout, and real phone screenshots are the only honest feedback loop.",
    keywords: ["nhland", "real estate", "mobile", "next.js", "motion", "case study"],
  },
  {
    slug: "crystal-reports-net-framework",
    title: "Crystal Reports in .NET Framework Projects",
    summary: "How I built seven Crystal Reports for CafeManagement with the RAS SDK and SetDataSource, and hit the 64-bit PlatformTarget trap.",
    keywords: ["crystal reports", ".net framework", "reporting", "pdf", "winforms"],
  },
  {
    slug: "design-system-with-shadcn-ui",
    title: "Building a Design System with shadcn/ui",
    summary: "shadcn/ui is code you own, not a library you install: copy-in components, Radix primitives, CVA variants and CSS-variable theming.",
    keywords: ["shadcn", "design system", "radix", "ui", "tailwind", "components"],
  },
  {
    slug: "docker-basics-for-web-developers",
    title: "Docker Basics for Web Developers",
    summary: "Images, containers and volumes, a multi-stage Dockerfile for a Next.js app, Compose with a database, and the mistakes I kept making.",
    keywords: ["docker", "containers", "devops", "compose", "deployment"],
  },
  {
    slug: "firebase-hosting-headers-caching-csp",
    title: "Firebase Hosting Headers, Caching and CSP Lessons",
    summary: "Lessons from configuring Firebase Hosting for VocabGo: rule ordering, immutable caching, a CSP that does not break CanvasKit, and the robots.txt rewrite trap.",
    keywords: ["firebase", "csp", "content security policy", "caching", "headers", "security", "hosting"],
  },
  {
    slug: "flutter-web-performance-wasm",
    title: "Flutter Web Performance: From Splash Screen to Wasm",
    summary: "How VocabGo went from a PageSpeed run that errored with NO_LCP to a mobile score of 65 by fixing caching, CSP and switching to a Wasm build.",
    keywords: ["flutter", "wasm", "webassembly", "pagespeed", "performance", "splash"],
  },
  {
    slug: "git-workflow-branches-backups-safe-redesigns",
    title: "Git Workflow: Branches, Backups and Safe Redesigns",
    summary: "Never redesign on a dirty working tree: commit to a backup branch first, work on a feature branch, restore files with git show.",
    keywords: ["git", "branches", "workflow", "backup", "version control"],
  },
  {
    slug: "java-oop-abstract-classes-banking-example",
    title: "Java OOP: Abstract Classes Through a Banking Example",
    summary: "An abstract TaiKhoan class, two concrete account types, and automated tests modelling a BIDV-style banking system in Java.",
    keywords: ["java", "oop", "abstract class", "banking", "inheritance"],
  },
  {
    slug: "nextjs-app-router-patterns",
    title: "Next.js App Router Patterns I Use Every Day",
    summary: "Nested layouts, route groups, loading and error boundaries, Server Actions and the metadata API, with the folder structure behind them.",
    keywords: ["next.js", "app router", "server actions", "layouts", "react"],
  },
  {
    slug: "pagespeed-lighthouse-report-guide",
    title: "PageSpeed Optimization: Reading a Lighthouse Report Properly",
    summary: "How to read a PageSpeed/Lighthouse report without chasing the score, using the VocabGo journey from NO_LCP to a mobile 65 with 1,450 ms TBT.",
    keywords: ["pagespeed", "lighthouse", "performance", "lcp", "seo", "optimization"],
  },
  {
    slug: "react-best-practices",
    title: "React Best Practices for Modern Development",
    summary: "Practical React habits: composition, honest state, and rendering only what changed.",
    keywords: ["react", "best practices", "components", "hooks", "performance"],
  },
  {
    slug: "react-server-components-getting-started",
    title: "Getting Started with React Server Components",
    summary: "Drawing the server/client boundary in the Next.js App Router, fetching data in Server Components, and avoiding serialization errors.",
    keywords: ["react server components", "rsc", "next.js", "server components"],
  },
  {
    slug: "rest-api-design-mistakes",
    title: "REST API Design Mistakes I Have Made",
    summary: "Six REST API mistakes from my own projects - verbs in URLs, 200 for every error, no pagination, missing validation - and the fixes.",
    keywords: ["rest", "api", "backend", "node", "design", "http"],
  },
  {
    slug: "role-based-access-control-desktop-apps",
    title: "Role-Based Access Control in Desktop Apps",
    summary: "Database-driven RBAC for five roles in CafeManagement, enforced in both the GUI and the business layer, with an audit log.",
    keywords: ["rbac", "permissions", "roles", "security", "access control", "winforms", "authorization"],
  },
  {
    slug: "smooth-animations-with-motion",
    title: "Smooth Animations with Motion for React",
    summary: "Motion is the successor to Framer Motion: springs, whileInView, layout animations and AnimatePresence, plus reduced-motion pitfalls.",
    keywords: ["motion", "framer motion", "animation", "react", "springs"],
  },
  {
    slug: "sql-server-stored-procedures",
    title: "SQL Server Stored Procedures for Real Projects",
    summary: "Why every database call in CafeManagement goes through a stored procedure, and how transactions and THROW keep sales and stock consistent.",
    keywords: ["sql server", "stored procedures", "transactions", "database", "t-sql"],
  },
  {
    slug: "swing-gui-that-does-not-look-dated",
    title: "Building a Swing GUI That Does Not Look Dated",
    summary: "A modern feel for a Java Swing banking app: six focused tabs, one BIDV brand colour, a single shared refresh method, proper UTF-8 for Vietnamese text.",
    keywords: ["java", "swing", "gui", "desktop", "utf-8"],
  },
  {
    slug: "tailwind-css-v4-css-first-configuration",
    title: "Tailwind CSS v4: CSS-First Configuration Explained",
    summary: "Tailwind v4 moves configuration into CSS with @theme and a single @import: what changed from v3, what broke, and how I migrated a real project.",
    keywords: ["tailwind", "css", "v4", "styling", "configuration"],
  },
  {
    slug: "typescript-strict-mode-survival-guide",
    title: "TypeScript Strict Mode Survival Guide",
    summary: "The strict flag family in depth, how to enable strict mode on legacy projects step by step, and handling null instead of abusing non-null assertions.",
    keywords: ["typescript", "strict mode", "types", "null"],
  },
  {
    slug: "typescript-tips-for-better-code",
    title: "TypeScript Tips for Better Code",
    summary: "Small TypeScript habits with outsized returns: strict mode, discriminated unions, unknown over any, and letting inference do the work.",
    keywords: ["typescript", "tips", "types", "discriminated unions"],
  },
  {
    slug: "winforms-gui-bus-dal-dto-architecture",
    title: "WinForms Architecture: GUI-BUS-DAL-DTO in Practice",
    summary: "How CafeManagement is structured into four strict layers so forms never touch SQL and every data call goes through a stored procedure.",
    keywords: ["winforms", "architecture", "c#", "layers", "gui-bus-dal-dto", ".net"],
  },
];
