import {
  CHAT_BLOGS,
  CHAT_PROFILE,
  CHAT_PROJECTS,
  SKILL_GROUPS,
  type ChatBlog,
} from "@/data/chat-knowledge";

export interface ChatLink {
  label: string;
  href: string;
}

export interface ChatAnswer {
  text: string;
  links: ChatLink[];
}

const VI_CHARS =
  /[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i;

export function detectVietnamese(text: string): boolean {
  return VI_CHARS.test(text);
}

export function blogLink(slug: string): ChatLink {
  const blog = CHAT_BLOGS.find((b) => b.slug === slug);
  return { label: blog ? blog.title : slug, href: "/blog/" + slug };
}

/** Score blog posts against a free-text query using their real keywords. */
export function findBlogs(query: string, limit = 3): ChatBlog[] {
  const q = query.toLowerCase();
  const words = q.split(/[^a-z0-9.+#]+/).filter((w) => w.length > 2);
  return CHAT_BLOGS.map((blog) => {
    let score = 0;
    const title = blog.title.toLowerCase();
    const summary = blog.summary.toLowerCase();
    for (const kw of blog.keywords) {
      if (q.includes(kw)) score += kw.includes(" ") || kw.length > 5 ? 6 : 4;
    }
    for (const w of words) {
      if (title.includes(w)) score += 2;
      if (summary.includes(w)) score += 1;
    }
    return { blog, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.blog);
}

interface SkillDef {
  name: string;
  aliases: string[];
}

export const KNOWN_SKILLS: SkillDef[] = [
  { name: "React", aliases: ["react"] },
  { name: "Next.js", aliases: ["next.js", "nextjs"] },
  { name: "TypeScript", aliases: ["typescript"] },
  { name: "JavaScript", aliases: ["javascript"] },
  { name: "Node.js", aliases: ["node.js", "nodejs", "node"] },
  { name: "Python", aliases: ["python"] },
  { name: "C#", aliases: ["c#", "csharp"] },
  { name: ".NET", aliases: [".net", "dotnet"] },
  { name: "WinForms", aliases: ["winforms", "windows forms"] },
  { name: "SQL Server", aliases: ["sql server", "mssql", "t-sql"] },
  { name: "ADO.NET", aliases: ["ado.net"] },
  { name: "Postgres", aliases: ["postgres", "postgresql"] },
  { name: "Java", aliases: ["java"] },
  { name: "Java Swing", aliases: ["swing"] },
  { name: "Crystal Reports", aliases: ["crystal reports"] },
  { name: "Flutter", aliases: ["flutter"] },
  { name: "Dart", aliases: ["dart"] },
  { name: "Firebase", aliases: ["firebase"] },
  { name: "Tailwind CSS", aliases: ["tailwind"] },
  { name: "Motion", aliases: ["motion", "framer motion"] },
  { name: "Docker", aliases: ["docker"] },
  { name: "Git", aliases: ["git"] },
  { name: "REST API", aliases: ["rest api", "restful"] },
];

/** Well-known skills a JD might ask for that are NOT in the profile. */
export const EXTRA_JD_SKILLS = [
  "Angular",
  "Vue.js",
  "PHP",
  "Laravel",
  "MySQL",
  "MongoDB",
  "GraphQL",
  "AWS",
  "Azure",
  "Kubernetes",
  "Redis",
  "Spring Boot",
  "Django",
  "Svelte",
  "React Native",
];

function containsAlias(text: string, alias: string): boolean {
  if (/[^a-z0-9 ]/.test(alias)) return text.includes(alias);
  const pattern = alias.replace(/ /g, "\s+");
  return new RegExp("(^|[^a-z0-9])" + pattern + "([^a-z0-9]|$)").test(text);
}

export function skillsInText(text: string): string[] {
  const t = text.toLowerCase();
  return KNOWN_SKILLS.filter((def) =>
    def.aliases.some((a) => containsAlias(t, a))
  ).map((def) => def.name);
}

export interface JDResult {
  percent: number;
  matched: string[];
  missing: string[];
  recognized: number;
  projects: { name: string; href: string; score: number }[];
}

/**
 * JD matcher. The percentage is honest by construction:
 * matched known skills / ALL skills recognized in the JD
 * (known skills found + well-known skills found that the profile lacks).
 */
export function matchJD(jd: string): JDResult {
  let text = jd.toLowerCase();
  const missing: string[] = [];
  if (text.includes("asp.net")) {
    missing.push("ASP.NET Core");
    text = text.replace(/asp\.net\s*(core)?/g, " ");
  }
  const matched = skillsInText(text);
  for (const extra of EXTRA_JD_SKILLS) {
    if (containsAlias(text, extra.toLowerCase())) missing.push(extra);
  }
  const recognized = matched.length + missing.length;
  const percent =
    recognized === 0 ? 0 : Math.round((matched.length / recognized) * 100);
  const matchedSet = new Set(matched);
  const projects = CHAT_PROJECTS.map((p) => ({
    name: p.shortName,
    href: p.href,
    score: p.technologies.filter((t) => matchedSet.has(t)).length,
  }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
  return { percent, matched, missing, recognized, projects };
}

export function isFreelanceIntent(text: string): boolean {
  const t = text.toLowerCase();
  if (t.includes("freelance")) return true;
  if (t.includes("i have a project")) return true;
  if (/(làm|lam)\s+(web|app|website|phần mềm|phan mem|dự án|du an)/.test(t)) return true;
  if (t.includes("thuê") || t.includes("thue")) return true;
  return /(build|create|make|develop|need|want|looking for|hire).{0,50}(website|web app|mobile app|landing page|management system|my project|a project)/.test(t);
}

function projectAnswer(index: number, intro: string): ChatAnswer {
  const p = CHAT_PROJECTS[index];
  const links: ChatLink[] = [];
  if (p.href.startsWith("http")) {
    links.push({ label: p.shortName + " - open", href: p.href });
  }
  for (const slug of p.blogSlugs.slice(0, 3)) links.push(blogLink(slug));
  const facts = p.facts.map((f) => "- " + f).join("\n");
  return {
    text: intro + "\n" + p.description + "\n" + facts,
    links,
  };
}

/** Main recruiter Q&A over the structured knowledge base. */
export function answerQuestion(raw: string): ChatAnswer {
  const vi = detectVietnamese(raw);
  const q = raw.toLowerCase();
  const mail: ChatLink = {
    label: "Email Tuan: " + CHAT_PROFILE.email,
    href: "mailto:" + CHAT_PROFILE.email,
  };

  if (/^(hi|hello|hey|xin chào|chào)\b/.test(q.trim()) && q.length < 30) {
    return {
      text: vi
        ? "Chào bạn! Tôi là trợ lý trên portfolio của Tuấn. Bạn có thể hỏi về kỹ năng, các dự án (CafeManagement, VocabGo, NHLand, BIDV), hoặc dán một JD để tôi đối chiếu mức độ phù hợp."
        : "Hi! I'm the assistant on Tuan's portfolio. Ask me about his skills, his projects (CafeManagement, VocabGo, NHLand, BIDV), or paste a job description and I'll check the fit.",
      links: [],
    };
  }

  if (/(permission|rbac|role-based|roles|access control|phân quyền|phan quyen)/.test(q)) {
    return projectAnswer(
      0,
      "Yes - role-based access control is a core part of CafeManagement:"
    );
  }

  if (/(transaction|consistency|stock|inventory transaction)/.test(q)) {
    const a = projectAnswer(
      0,
      "Transactions and data consistency are handled in CafeManagement at the database layer:"
    );
    a.links = [blogLink("sql-server-stored-procedures"), blogLink("ado-net-without-an-orm")];
    return a;
  }

  if (/(pagespeed|lighthouse|flutter|wasm|webassembly|csp|firebase|splash)/.test(q)) {
    return projectAnswer(
      1,
      "That is the VocabGo story - Flutter web performance work on Firebase Hosting:"
    );
  }

  if (/(cafemanagement|coffee shop|winforms|crystal reports)/.test(q)) {
    return projectAnswer(0, "Here is CafeManagement, his largest desktop project:");
  }
  if (/(vocabgo|vocabulary)/.test(q)) {
    return projectAnswer(1, "Here is VocabGo:");
  }
  if (/(nhland|real[- ]estate|realty)/.test(q)) {
    return projectAnswer(2, "Here is NHLand, his real-estate website:");
  }
  if (/(bidv|bank|java|swing|oop)/.test(q)) {
    return projectAnswer(3, "Here is his Java banking project for BIDV:");
  }

  if (/(contact|reach|available|availability|open to work|liên hệ|lien he)/.test(q)) {
    return {
      text:
        CHAT_PROFILE.name +
        " is based in " +
        CHAT_PROFILE.location +
        " and is open to full-time roles and freelance projects. The fastest way to reach him is email: " +
        CHAT_PROFILE.email +
        ".",
      links: [mail, { label: "LinkedIn", href: CHAT_PROFILE.linkedin }],
    };
  }

  if (/(experience|how long|years|since when|kinh nghiệm|kinh nghiem|bao lâu)/.test(q)) {
    return {
      text:
        "Tuan has been coding since " +
        CHAT_PROFILE.codingSince +
        " and works as a fullstack developer across web (Next.js, Node.js), desktop (C# WinForms, Java Swing) and mobile/web (Flutter). His four featured projects are CafeManagement, VocabGo, NHLand and BIDV Bank Account Management.",
      links: CHAT_PROJECTS.filter((p) => p.href.startsWith("http")).map((p) => ({
        label: p.shortName,
        href: p.href,
      })),
    };
  }

  if (/(strongest|best skills|skills|tech stack|technologies|kỹ năng|ky nang|công nghệ)/.test(q)) {
    const lines = Object.entries(SKILL_GROUPS)
      .map(([group, skills]) => group + ": " + skills.join(", "))
      .join("\n");
    return {
      text:
        "Tuan's strongest areas are full-stack web (React, Next.js, TypeScript, Node.js) and desktop systems (C# WinForms, SQL Server), with Flutter for web/mobile. Full list:\n" +
        lines,
      links: [
        blogLink("winforms-gui-bus-dal-dto-architecture"),
        blogLink("nextjs-app-router-patterns"),
      ],
    };
  }

  // A question naming a known skill: answer with the projects that prove it.
  const skills = skillsInText(q);
  if (skills.length > 0) {
    const hits = CHAT_PROJECTS.filter((p) =>
      p.technologies.some((t) => skills.includes(t))
    );
    const blogs = findBlogs(q, 2);
    if (hits.length > 0) {
      const lines = hits
        .map((p) => "- " + p.shortName + ": " + p.description)
        .join("\n");
      return {
        text:
          "Tuan uses " +
          skills.join(", ") +
          " in real projects:\n" +
          lines,
        links: [
          ...hits
            .filter((p) => p.href.startsWith("http"))
            .map((p) => ({ label: p.shortName + " - open", href: p.href })),
          ...blogs.map((b) => blogLink(b.slug)),
        ],
      };
    }
  }

  // Blog knowledge search.
  const blogs = findBlogs(q, 3);
  if (blogs.length > 0) {
    const lines = blogs.map((b) => "- " + b.title + ": " + b.summary).join("\n");
    return {
      text: "These posts from Tuan's blog match your question:\n" + lines,
      links: blogs.map((b) => blogLink(b.slug)),
    };
  }

  return {
    text: vi
      ? "Tôi không có thông tin đó trong dữ liệu portfolio. Bạn có thể liên hệ trực tiếp với Tuấn qua email " +
        CHAT_PROFILE.email +
        " - anh ấy trả lời nhanh nhất qua kênh này."
      : "I don't have that detail in the portfolio data. You can reach Tuan directly at " +
        CHAT_PROFILE.email +
        " - email is the fastest way to get an answer.",
    links: [mail, { label: "LinkedIn", href: CHAT_PROFILE.linkedin }],
  };
}
