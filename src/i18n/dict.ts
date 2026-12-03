/**
 * UI string dictionary for the EN/VI language switch.
 * Content data (summary, project descriptions, services) lives in
 * resume.tsx / data/db.seed.json as { en, vi } pairs; this file only
 * covers interface strings.
 */

export type Lang = "en" | "vi";

const en = {
  nav: {
    home: "Home",
    blog: "Blog",
    theme: "Theme",
  },
  hero: {
    available: "Available for work",
    greeting: "Hi, I'm",
    viewWork: "View my work",
    readBlog: "Read the blog",
    downloadCv: "Download CV",
  },
  sections: {
    about: "About",
    whatIDo: "What I Do",
    work: "Work Experience",
    education: "Education",
    skills: "Skills",
    projectsBadge: "My Projects",
    projectsTitle: "Check out my latest work",
    projectsSubtitle:
      "I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.",
    relatedWriting: "Related writing: ",
    present: "Present",
  },
  contact: {
    badge: "Contact",
    title: "Get in Touch",
    intro:
      "I'm open to full-time roles and freelance projects - the fastest way to reach me is email. Tell me a little about what you're building and I'll get back to you as soon as I can.",
    namePh: "Your name",
    emailPh: "Your email",
    messagePh: "What would you like to build or discuss?",
    send: "Send message",
    fillError: "Please fill in your name, email, and a short message first.",
    note: "Your email app will open to send this message.",
    downloadCv: "Download CV",
  },
  showcase: {
    title: "Building digital experiences with care.",
    subtitle: "Clean code · Modern design · Real products",
    aria: "Animated illustration of a city skyline over calm water at dusk",
  },
  blog: {
    posts: "posts",
    subtitle: "My thoughts on software development, life, and more.",
    page: "Page",
    of: "of",
    previous: "Previous",
    next: "Next",
    empty: "No blog posts yet. Check back soon!",
    backToBlog: "Back to Blog",
    viNote: "",
  },
  chat: {
    askMe: "Ask me",
    openLabel: "Open chat with Tuan's assistant",
    dialogLabel: "Chat with Tuan's assistant",
    closeLabel: "Close chat",
    title: "Tuan's Assistant",
    subtitle: "Answers from his real projects & blog",
    greeting:
      "Hi! I'm Tuan's portfolio assistant. I answer from his real profile, projects and blog - no guessing. Ask about his skills or projects, find a blog post, leave a freelance brief, or paste a job description to check the fit.",
    chips: {
      skills: "What are Tuan's strongest skills?",
      dotnet: "Show me a project with .NET / SQL Server",
      freelance: "I have a freelance project",
      jd: "Check a job description (JD)",
    },
    placeholder: "Ask about skills, projects, blog...",
    inputLabel: "Type your question",
    sendLabel: "Send message",
    jdPlaceholder: "Paste the full job description here...",
    jdLabel: "Job description",
    analyze: "Analyze JD",
    cancel: "Cancel",
    jdIntro:
      "Paste the full job description in the box below and press Analyze. I'll compare it against Tuan's known skills and show the match honestly.",
    jdHint:
      "Please paste the job description in the box above and press Analyze - or press Cancel to ask a normal question.",
    jdTooShort:
      "That looks too short for a job description - please paste the full JD so I can compare it properly.",
    jdNoSkills:
      "I couldn't recognize any known skill keywords in that text, so I can't score it honestly. Try pasting the requirements section of the JD.",
    matchLabel: "Match",
    matchNote:
      "of the {recognized} skills I could recognize in this JD are in Tuan's profile - the score only counts recognized skill keywords, nothing else",
    matchedLabel: "Matched",
    missingLabel: "Not in his profile",
    noneLabel: "none",
    missingNoneLabel: "none recognized",
    relevantLabel: "Most relevant projects",
    emailTuan: "Email Tuan",
    leadIntro:
      "Great - I'll take your brief in 4 short questions, then summarize it so you can send it to Tuan.",
    leadDone: "All noted. Here is your brief:",
    sendBrief: "Send this brief to Tuan",
  },
};

export type Dict = typeof en;

const vi: Dict = {
  nav: {
    home: "Trang chủ",
    blog: "Blog",
    theme: "Giao diện",
  },
  hero: {
    available: "Đang sẵn sàng nhận việc",
    greeting: "Xin chào, tôi là",
    viewWork: "Xem dự án của tôi",
    readBlog: "Đọc blog",
    downloadCv: "Tải CV",
  },
  sections: {
    about: "Giới thiệu",
    whatIDo: "Tôi làm gì",
    work: "Kinh nghiệm làm việc",
    education: "Học vấn",
    skills: "Kỹ năng",
    projectsBadge: "Dự án của tôi",
    projectsTitle: "Xem các dự án mới nhất",
    projectsSubtitle:
      "Tôi đã làm nhiều loại dự án, từ website đơn giản đến ứng dụng web phức tạp. Đây là một vài dự án tôi tâm đắc nhất.",
    relatedWriting: "Bài viết liên quan: ",
    present: "Hiện tại",
  },
  contact: {
    badge: "Liên hệ",
    title: "Liên hệ với tôi",
    intro:
      "Tôi đang sẵn sàng cho công việc toàn thời gian và các dự án freelance — cách nhanh nhất để liên hệ là qua email. Hãy cho tôi biết một chút về thứ bạn đang xây dựng, tôi sẽ phản hồi sớm nhất có thể.",
    namePh: "Tên của bạn",
    emailPh: "Email của bạn",
    messagePh: "Bạn muốn xây dựng hay trao đổi điều gì?",
    send: "Gửi tin nhắn",
    fillError: "Vui lòng điền tên, email và một tin nhắn ngắn trước.",
    note: "Ứng dụng email của bạn sẽ mở ra để gửi tin nhắn này.",
    downloadCv: "Tải CV",
  },
  showcase: {
    title: "Xây dựng trải nghiệm số bằng cả tâm huyết.",
    subtitle: "Code sạch · Thiết kế hiện đại · Sản phẩm thật",
    aria: "Minh họa hoạt hình đường chân trời thành phố bên mặt nước yên bình lúc hoàng hôn",
  },
  blog: {
    posts: "bài viết",
    subtitle: "Suy nghĩ của tôi về phát triển phần mềm, cuộc sống và nhiều hơn nữa.",
    page: "Trang",
    of: "/",
    previous: "Trước",
    next: "Tiếp",
    empty: "Chưa có bài viết nào. Quay lại sau nhé!",
    backToBlog: "Quay lại Blog",
    viNote: "Lưu ý: nội dung các bài viết hiện chỉ có bản tiếng Anh.",
  },
  chat: {
    askMe: "Hỏi tôi",
    openLabel: "Mở chat với trợ lý của Tuấn",
    dialogLabel: "Chat với trợ lý của Tuấn",
    closeLabel: "Đóng chat",
    title: "Trợ lý của Tuấn",
    subtitle: "Trả lời từ dự án & blog thật của anh ấy",
    greeting:
      "Xin chào! Tôi là trợ lý trên portfolio của Tuấn. Tôi trả lời từ hồ sơ, dự án và blog thật của anh ấy — không đoán mò. Hãy hỏi về kỹ năng hoặc dự án, tìm một bài blog, để lại yêu cầu freelance, hoặc dán mô tả công việc (JD) để kiểm tra độ phù hợp.",
    chips: {
      skills: "Kỹ năng mạnh nhất của Tuấn là gì?",
      dotnet: "Cho tôi xem một dự án dùng .NET / SQL Server",
      freelance: "Tôi có một dự án freelance",
      jd: "Kiểm tra một mô tả công việc (JD)",
    },
    placeholder: "Hỏi về kỹ năng, dự án, blog...",
    inputLabel: "Nhập câu hỏi của bạn",
    sendLabel: "Gửi tin nhắn",
    jdPlaceholder: "Dán toàn bộ mô tả công việc vào đây...",
    jdLabel: "Mô tả công việc",
    analyze: "Phân tích JD",
    cancel: "Hủy",
    jdIntro:
      "Dán toàn bộ mô tả công việc vào ô bên dưới rồi bấm Phân tích. Tôi sẽ đối chiếu với các kỹ năng đã biết của Tuấn và hiển thị kết quả trung thực.",
    jdHint:
      "Hãy dán mô tả công việc vào ô phía trên rồi bấm Phân tích — hoặc bấm Hủy để hỏi câu hỏi bình thường.",
    jdTooShort:
      "Nội dung này quá ngắn để là một mô tả công việc — hãy dán toàn bộ JD để tôi đối chiếu chính xác.",
    jdNoSkills:
      "Tôi không nhận diện được từ khóa kỹ năng quen thuộc nào trong đoạn này nên không thể chấm điểm trung thực. Hãy thử dán phần yêu cầu (requirements) của JD.",
    matchLabel: "Mức khớp",
    matchNote:
      "trong số {recognized} kỹ năng tôi nhận diện được trong JD này có trong hồ sơ của Tuấn — điểm chỉ tính các từ khóa kỹ năng nhận diện được, không tính gì khác",
    matchedLabel: "Đã khớp",
    missingLabel: "Chưa có trong hồ sơ",
    noneLabel: "không có",
    missingNoneLabel: "không nhận diện được",
    relevantLabel: "Dự án liên quan nhất",
    emailTuan: "Email cho Tuấn",
    leadIntro:
      "Tuyệt vời — tôi sẽ ghi lại yêu cầu của bạn qua 4 câu hỏi ngắn, rồi tóm tắt để bạn gửi cho Tuấn.",
    leadDone: "Đã ghi xong. Tóm tắt yêu cầu của bạn:",
    sendBrief: "Gửi brief này cho Tuấn",
  },
};

export const dict: Record<Lang, Dict> = { en, vi };
