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
    { slug: "application-process", title: { en: "The application process", zh: "申请流程", vi: "Quy trình nộp hồ sơ", ko: "지원 절차", ja: "出願の流れ" } },
    { slug: "applying-from-abroad", title: { en: "Applying from your country", zh: "从你所在的国家申请", vi: "Nộp hồ sơ từ quốc gia của bạn", ko: "내 나라에서 지원하기", ja: "自分の国から出願する" } }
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
    desc: { en: "Enter your grades, budget and what you want from a campus. See colleges ranked by fit, with cost, admission rate and test scores from official U.S. data.", zh: "填写成绩、预算和你想要的校园环境，按匹配度查看大学排序，并附上来自美国官方数据的费用、录取率和标化分数。", vi: "Nhập điểm, ngân sách và mong muốn về môi trường học. Xem các trường xếp theo mức phù hợp, kèm chi phí, tỷ lệ nhận và điểm thi từ dữ liệu chính thức của Mỹ." } },
  { slug: "find-your-college", ready: true,
    title: { en: "Find your college type", zh: "测测你适合哪类大学", vi: "Tìm loại trường phù hợp" },
    desc: { en: "21 questions about how you like to learn, live and pay. See which types of colleges may fit you and a ranked table of colleges to research.", zh: "21 道题，从学习方式、生活环境和费用出发，看看哪类大学可能适合你，并得到一张按匹配度排序的大学表。", vi: "21 câu hỏi về cách học, môi trường sống và chi phí. Xem loại trường nào có thể hợp với bạn và bảng các trường xếp theo mức phù hợp." } },
  { slug: "english-compare", ready: true,
    title: { en: "English test comparison", zh: "英语考试对比", vi: "So sánh bài thi tiếng Anh" },
    desc: { en: "IELTS, TOEFL and Duolingo side by side, and how to find a test center or a test you can take at home, wherever you live.", zh: "雅思、托福和多邻国横向对比，以及无论你在哪个国家，如何找到考点或可以在家参加的考试。", vi: "IELTS, TOEFL và Duolingo đặt cạnh nhau, kèm cách tìm điểm thi hoặc bài thi làm tại nhà, dù bạn ở đâu." } },
  { slug: "timeline", ready: true,
    title: { en: "Application timeline", zh: "申请时间线", vi: "Lịch nộp hồ sơ" },
    desc: { en: "What to do each season from grade 11 to your first day on campus, with a checklist saved in your browser.", zh: "从高二到入学第一天，每个阶段该做什么，附可勾选的清单（只保存在你的浏览器里）。", vi: "Việc cần làm theo từng giai đoạn, từ lớp 11 đến ngày đầu tiên ở trường, kèm danh sách việc lưu trong trình duyệt của bạn." } },
  { slug: "resources", ready: true,
    title: { en: "Resource library", zh: "资源库", vi: "Thư viện tài nguyên" },
    desc: { en: "Official sources, our own guides and checked opportunities in one place, for students in any country.", zh: "官方来源、我们自己写的指南和核实过的机会，集中在一处，适合任何国家的学生。", vi: "Nguồn chính thức, hướng dẫn của chúng tôi và các cơ hội đã kiểm chứng ở cùng một chỗ, cho học sinh ở mọi quốc gia." } },
  { slug: "check-yourself", ready: true,
    title: { en: "Check what you know", zh: "测测你知道多少", vi: "Kiểm tra hiểu biết" },
    desc: { en: "Five short questions before and after reading, so you can see what you learned. Anonymous.", zh: "读指南之前和之后各做一次五道小题，看看自己学到了什么。匿名作答。", vi: "Năm câu hỏi ngắn trước và sau khi đọc để thấy mình đã học được gì. Ẩn danh." } }
];
