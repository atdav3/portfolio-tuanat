import { Icons } from "@/components/icons";
import {
  HomeIcon,
  NotebookIcon,
  Code,
  Layout,
  Server,
  Network,
  Database,
  PenTool,
} from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

type Education = {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  start: string;
  end: string;
};

type Hackathon = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: { title: string; icon: React.ReactNode; href: string }[];
};

export const DATA = {
  name: "Trần Anh Tuấn",
  initials: "TA",
  url: "https://portfolio-tuanat.vercel.app",
  location: "Hanoi Capital Region, Vietnam",
  locationLink: "https://www.google.com/maps/place/Hanoi",
  description:
    "Fullstack Developer from Hanoi, Vietnam. I create exceptional digital experiences through clean code, modern design, and innovative solutions.",
  descriptionVi:
    "Lập trình viên Fullstack đến từ Hà Nội, Việt Nam. Tôi tạo ra những trải nghiệm số ấn tượng bằng code sạch, thiết kế hiện đại và các giải pháp sáng tạo.",
  summary:
    "I started coding in 2022, and my main focus is full-stack web development, built through freelance work and indie projects for real clients and my own products. I love all kinds of technology, both hardware and software. I am serious about building startups, working in professional environments, and always seeking new ideas in business and technology.",
  summaryVi:
    "Tôi bắt đầu lập trình từ năm 2022, trọng tâm chính là phát triển web full-stack, được xây dựng qua công việc freelance và các dự án indie cho khách hàng thật cũng như sản phẩm của chính mình. Tôi yêu thích mọi loại công nghệ, cả phần cứng lẫn phần mềm. Tôi nghiêm túc với việc xây dựng startup, làm việc trong môi trường chuyên nghiệp và luôn tìm kiếm những ý tưởng mới trong kinh doanh và công nghệ.",
  avatarUrl: "/avatar.jpg",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "C#", icon: Csharp },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "davetranxx@gmail.com",
    tel: "+84393225719",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/atdav3",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/tuanat/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:davetranxx@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Freelance & Indie Development",
      badges: [],
      location: "Hanoi, Vietnam",
      title: "Fullstack Developer",
      logoUrl: "",
      start: "2022",
      end: "Present",
      description:
        "Build full-stack web applications for clients and my own indie products - from landing pages and business websites to complete management systems with authentication, role-based permissions, reporting, and production deployment.",
      descriptionVi:
        "Xây dựng ứng dụng web full-stack cho khách hàng và các sản phẩm indie của riêng mình — từ landing page, website doanh nghiệp đến hệ thống quản lý hoàn chỉnh với xác thực, phân quyền theo vai trò, báo cáo và triển khai production.",
    },
  ],
  education: [] as Education[],
  projects: [
    {
      title: "CafeManagement - Coffee Shop Management System",
      href: "https://github.com/atdav3/CoffeManagement",
      dates: "Nov 2026",
      active: true,
      description:
        "A complete coffee shop management system for a small single-counter shop: POS, table management, kitchen preparation queue, inventory, and reporting. Built with C# WinForms on .NET Framework 4.8 and SQL Server (ADO.NET stored procedures only), with a GUI-BUS-DAL-DTO architecture, database-driven permissions for 5 roles (Admin, Manager, Cashier, Barista, Waiter), and 7 Crystal Reports verified against the real database.",
      descriptionVi:
        "Hệ thống quản lý quán cà phê hoàn chỉnh cho quán nhỏ một quầy: bán hàng tại quầy (POS), quản lý bàn, hàng đợi pha chế, kho và báo cáo. Xây dựng bằng C# WinForms trên .NET Framework 4.8 và SQL Server (chỉ dùng stored procedure qua ADO.NET), kiến trúc GUI-BUS-DAL-DTO, phân quyền theo cơ sở dữ liệu cho 5 vai trò (Admin, Manager, Cashier, Barista, Waiter) và 7 báo cáo Crystal Reports đã kiểm chứng trên dữ liệu thật.",
      technologies: [
        "C#",
        "WinForms",
        ".NET Framework 4.8",
        "SQL Server",
        "ADO.NET",
        "Crystal Reports",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/atdav3/CoffeManagement",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/cafemanagement.jpg",
      video: "",
      relatedBlogs: [
        { slug: "winforms-gui-bus-dal-dto-architecture", title: "WinForms Architecture: GUI-BUS-DAL-DTO" },
        { slug: "sql-server-stored-procedures", title: "SQL Server Stored Procedures" },
        { slug: "ado-net-without-an-orm", title: "ADO.NET Without an ORM" },
        { slug: "role-based-access-control-desktop-apps", title: "RBAC in Desktop Apps" },
        { slug: "crystal-reports-net-framework", title: "Crystal Reports in .NET Framework" },
      ],
    },
    {
      title: "VocabGo - English Vocabulary Learning App",
      href: "https://vocabgo-c37af.web.app",
      dates: "Nov 2026",
      active: true,
      description:
        "A Flutter web app for learning English vocabulary, deployed on Firebase Hosting. Optimized from a failing PageSpeed run to a passing score with immutable caching, a WebAssembly build, deferred loading, and hardened security headers - with every deploy verified live in a real browser.",
      descriptionVi:
        "Ứng dụng web học từ vựng tiếng Anh bằng Flutter, triển khai trên Firebase Hosting. Tối ưu từ một lượt chấm PageSpeed trượt thành đạt nhờ bộ nhớ đệm immutable, bản dựng WebAssembly, tải trì hoãn và tăng cường header bảo mật — mọi lần triển khai đều được kiểm chứng trực tiếp trên trình duyệt thật.",
      technologies: ["Flutter", "Dart", "Firebase", "WebAssembly"],
      links: [
        {
          type: "Website",
          href: "https://vocabgo-c37af.web.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/vocabgo.jpg",
      video: "",
      relatedBlogs: [
        { slug: "flutter-web-performance-wasm", title: "Flutter Web Performance: Splash to Wasm" },
        { slug: "firebase-hosting-headers-caching-csp", title: "Firebase Hosting: Headers, Caching & CSP" },
        { slug: "pagespeed-lighthouse-report-guide", title: "Reading a Lighthouse Report Properly" },
      ],
    },
    {
      title: "NHLand - Real Estate Website",
      href: "#projects",
      dates: "Nov 2026",
      active: true,
      description:
        "A real-estate website for the Vietnamese market with Motion-based animations and listing galleries, plus a mobile experience designed separately from desktop - compact horizontal cards, swipe galleries, and a floating contact bar - refined over several rounds of review on a real phone.",
      descriptionVi:
        "Website bất động sản cho thị trường Việt Nam với hiệu ứng chuyển động bằng Motion và thư viện ảnh tin đăng, cùng trải nghiệm di động được thiết kế riêng tách biệt với desktop — thẻ ngang gọn, thư viện ảnh vuốt và thanh liên hệ nổi — tinh chỉnh qua nhiều vòng kiểm tra trên điện thoại thật.",
      technologies: ["Next.js", "React", "Motion", "Tailwind CSS"],
      links: [],
      image: "/projects/nhland.jpg",
      video: "",
      relatedBlogs: [
        { slug: "building-nhland-real-estate-website", title: "What I Learned Building a Real-Estate Website" },
        { slug: "nextjs-app-router-patterns", title: "Next.js App Router Patterns I Use Every Day" },
        { slug: "smooth-animations-with-motion", title: "Smooth Animations with Motion for React" },
      ],
    },
    {
      title: "BIDV Bank Account Management",
      href: "#projects",
      dates: "Nov 2026",
      active: true,
      description:
        "My final OOP assignment, built solo: a BIDV bank account management system in Java with a six-tab Swing GUI. An abstract account model covers payment accounts (overdraft, monthly fees) and savings accounts (term interest, early-withdrawal rules), plus customers, transactions, statements, and statistics - verified with automated tests passing 16/16 and 17/17.",
      descriptionVi:
        "Bài tập cuối kỳ OOP do tôi tự làm một mình: hệ thống quản lý tài khoản ngân hàng BIDV bằng Java với giao diện Swing 6 tab. Mô hình tài khoản trừu tượng bao phủ tài khoản thanh toán (thấu chi, phí hàng tháng) và tài khoản tiết kiệm (lãi suất kỳ hạn, quy tắc rút trước hạn), cùng khách hàng, giao dịch, sao kê và thống kê — đã kiểm chứng bằng test tự động đạt 16/16 và 17/17.",
      technologies: ["Java", "Java Swing", "OOP", "JDK 21"],
      links: [],
      image: "/projects/bidv.jpg",
      video: "",
      relatedBlogs: [
        { slug: "java-oop-abstract-classes-banking-example", title: "Java OOP: Abstract Classes (Banking Example)" },
        { slug: "swing-gui-that-does-not-look-dated", title: "Building a Swing GUI That Does Not Look Dated" },
      ],
    },
  ],
  stats: [
    { value: 4, suffix: "+", label: "Years of coding", labelVi: "Năm lập trình" },
    { value: 12, suffix: "+", label: "Projects built", labelVi: "Dự án đã làm" },
    { value: 15, suffix: "+", label: "Technologies", labelVi: "Công nghệ" },
    { value: 23, suffix: "", label: "Blog posts", labelVi: "Bài blog" },
  ],
  services: [
    {
      title: "Full-Stack Web Development",
      titleVi: "Phát triển Web Full-Stack",
      icon: Code,
      description:
        "End-to-end web applications: interfaces people enjoy using, backed by APIs and databases that stay fast and safe in production.",
      descriptionVi:
        "Ứng dụng web đầu-cuối: giao diện mà người dùng thích sử dụng, đi cùng API và cơ sở dữ liệu luôn nhanh và an toàn khi chạy production.",
    },
    {
      title: "Frontend Development",
      titleVi: "Phát triển Frontend",
      icon: Layout,
      description:
        "Responsive, accessible interfaces with React and Next.js, modern animation, and a design system that keeps every page consistent.",
      descriptionVi:
        "Giao diện responsive, dễ tiếp cận với React và Next.js, chuyển động hiện đại và hệ thống thiết kế giữ mọi trang nhất quán.",
    },
    {
      title: "Backend Development",
      titleVi: "Phát triển Backend",
      icon: Server,
      description:
        "Server-side logic, authentication, and business rules built with Node.js and .NET, structured in layers that are easy to test and change.",
      descriptionVi:
        "Logic phía server, xác thực và quy tắc nghiệp vụ xây dựng bằng Node.js và .NET, cấu trúc theo lớp dễ kiểm thử và thay đổi.",
    },
    {
      title: "API Development",
      titleVi: "Phát triển API",
      icon: Network,
      description:
        "Clean REST APIs with proper status codes, validation, and pagination, designed so the frontend never has to guess.",
      descriptionVi:
        "REST API sạch với mã trạng thái đúng, kiểm tra dữ liệu và phân trang, được thiết kế để frontend không bao giờ phải đoán.",
    },
    {
      title: "Database Design",
      titleVi: "Thiết kế Cơ sở dữ liệu",
      icon: Database,
      description:
        "Schemas and stored procedures on SQL Server and Postgres that keep data consistent, with transactions where money and stock are involved.",
      descriptionVi:
        "Lược đồ và stored procedure trên SQL Server và Postgres giữ dữ liệu nhất quán, có transaction ở những nơi liên quan đến tiền và tồn kho.",
    },
    {
      title: "UI/UX Design",
      titleVi: "Thiết kế UI/UX",
      icon: PenTool,
      description:
        "Interfaces designed mobile-first and reviewed on real devices, iterating from screenshots and real usage instead of assumptions.",
      descriptionVi:
        "Giao diện được thiết kế mobile-first và kiểm tra trên thiết bị thật, lặp lại từ ảnh chụp và sử dụng thực tế thay vì giả định.",
    },
  ],
  hackathons: [] as Hackathon[],
} as const;
