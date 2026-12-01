// Guide categories and tools, in the order the menus and the home page show them.
// en, zh, vi written here; ko, ja for categories and guides too (fixed titles from i18n-src/GLOSSARY.md)
type L3 = { en: string; zh: string; vi: string; ko?: string; ja?: string };
export type GuideRef = { slug: string; title: L3 };
export type Category = { id: string; label: L3; guides: GuideRef[] };

export const CATEGORIES: Category[] = [
  { id: "understand", label: { en: "Understand U.S. education", zh: "了解美国教育", vi: "Hiểu về giáo dục Mỹ", ko: "미국 교육 이해하기", ja: "アメリカの教育を知る" }, guides: [
    { slug: "education-system", title: { en: "The U.S. education system", zh: "美国教育体系", vi: "Hệ thống giáo dục Mỹ", ko: "미국 교육 제도", ja: "アメリカの教育制度" } },
    { slug: "high-school", title: { en: "U.S. high school", zh: "美国高中", vi: "Trung học ở Mỹ", ko: "미국 고등학교", ja: "アメリカの高校" } },
    { slug: "college-types", title: { en: "Types of colleges", zh: "大学类型", vi: "Các loại trường đại học", ko: "대학 유형", ja: "大学の種類" } }
  ] },
  { id: "tests", label: { en: "Tests", zh: "考试", vi: "Các kỳ thi", ko: "시험", ja: "試験" }, guides: [
    { slug: "sat-act-ap", title: { en: "SAT, ACT and AP", zh: "SAT、ACT 和 AP", vi: "SAT, ACT và AP", ko: "SAT, ACT와 AP", ja: "SAT・ACT・AP" } },
    { slug: "english-tests", title: { en: "English tests", zh: "英语考试", vi: "Bài thi tiếng Anh", ko: "영어 시험", ja: "英語試験" } }
  ] },
  { id: "opportunities", label: { en: "Opportunities", zh: "机会", vi: "Cơ hội", ko: "기회", ja: "機会" }, guides: [
    { slug: "summer-programs", title: { en: "Summer programs", zh: "暑期项目", vi: "Chương trình hè", ko: "여름 프로그램", ja: "サマープログラム" } }
  ] },
  { id: "apply", label: { en: "Apply", zh: "申请", vi: "Nộp hồ sơ", ko: "지원하기", ja: "出願" }, guides: [
    { slug: "application-process", title: { en: "The application process", zh: "申请流程", vi: "Quy trình nộp hồ sơ", ko: "지원 절차", ja: "出願の流れ" } }
  ] },
  { id: "costs", label: { en: "Costs and aid", zh: "费用与奖学金", vi: "Chi phí và học bổng", ko: "학비와 장학금", ja: "費用と奨学金" }, guides: [
    { slug: "financial-aid", title: { en: "Scholarships and financial aid", zh: "奖学金与助学金", vi: "Học bổng và hỗ trợ tài chính", ko: "장학금과 재정 지원", ja: "奨学金と経済支援" } }
  ] },
  { id: "visa", label: { en: "Visa and departure", zh: "签证与出发", vi: "Visa và lên đường", ko: "비자와 출국", ja: "ビザと出発" }, guides: [
    { slug: "f1-visa", title: { en: "The F-1 student visa", zh: "F-1 学生签证", vi: "Visa du học F-1", ko: "F-1 학생 비자", ja: "F-1 学生ビザ" } },
    { slug: "before-you-leave", title: { en: "Before you leave", zh: "出发前准备", vi: "Trước khi lên đường", ko: "출국 전 준비", ja: "出発前の準備" } }
  ] }
];

export const GUIDES: GuideRef[] = CATEGORIES.flatMap(c => c.guides);
export const guideBySlug = (slug: string) => GUIDES.find(g => g.slug === slug);
export const categoryOf = (slug: string) => CATEGORIES.find(c => c.guides.some(g => g.slug === slug));

export type Tool = { slug: string; title: L3; desc: L3; ready: boolean };
export const TOOLS: Tool[] = [
  { slug: "college-match", ready: true,
    title: { en: "College match", zh: "选校匹配", vi: "Gợi ý chọn trường" },
    desc: { en: "Answer five quick questions and see colleges to start researching, with the reasons each one might fit.", zh: "回答五个简单问题，看看可以从哪些大学开始了解，以及每所学校可能适合你的原因。", vi: "Trả lời năm câu hỏi ngắn để xem các trường nên bắt đầu tìm hiểu, kèm lý do vì sao trường đó có thể phù hợp." } },
  { slug: "resources", ready: true,
    title: { en: "Resource library", zh: "资源库", vi: "Thư viện tài nguyên" },
    desc: { en: "Official sources, our own guides and checked opportunities. Filter by China or Vietnam.", zh: "官方来源、我们自己写的指南和核实过的机会。可以按中国或越南筛选。", vi: "Nguồn chính thức, hướng dẫn của chúng tôi và các cơ hội đã kiểm chứng. Lọc theo Trung Quốc hoặc Việt Nam." } },
  { slug: "check-yourself", ready: true,
    title: { en: "Check what you know", zh: "测测你知道多少", vi: "Kiểm tra hiểu biết" },
    desc: { en: "Five short questions before and after reading, so you can see what you learned. Anonymous.", zh: "读指南之前和之后各做一次五道小题，看看自己学到了什么。匿名作答。", vi: "Năm câu hỏi ngắn trước và sau khi đọc để thấy mình đã học được gì. Ẩn danh." } },
  { slug: "find-your-college", ready: false,
    title: { en: "Find your college type", zh: "测测你适合哪类大学", vi: "Tìm loại trường phù hợp" },
    desc: { en: "21 questions about how you like to learn, live and pay, to see which types of colleges may fit you.", zh: "21 道题，从学习方式、生活环境和费用出发，看看哪类大学可能适合你。", vi: "21 câu hỏi về cách học, môi trường sống và chi phí để xem loại trường nào có thể hợp với bạn." } },
  { slug: "english-compare", ready: false,
    title: { en: "English test comparison", zh: "英语考试对比", vi: "So sánh bài thi tiếng Anh" },
    desc: { en: "IELTS, TOEFL and Duolingo side by side, with where to take each one in China and Vietnam.", zh: "雅思、托福和多邻国横向对比，并列出在中国和越南的考试地点。", vi: "IELTS, TOEFL và Duolingo đặt cạnh nhau, kèm nơi đăng ký thi ở Việt Nam và Trung Quốc." } },
  { slug: "timeline", ready: false,
    title: { en: "Application timeline", zh: "申请时间线", vi: "Lịch nộp hồ sơ" },
    desc: { en: "What to do each season from grade 11 to the summer before college.", zh: "从高二到出发前的暑假，每个季节该做什么。", vi: "Việc cần làm theo từng mùa, từ lớp 11 đến mùa hè trước khi vào đại học." } }
];
