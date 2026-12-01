// The eight roadmap stages (improvement plan, part 5). Each stage links to the guides that cover it.
// grades: which grade group sees this stage highlighted (1 = grade 9–10, 2 = grade 11, 3 = grade 12)
export type Stage = {
  id: string;
  grades: number[];
  guides: string[];          // guide slugs under guides/us/
  tools?: string[];          // tool slugs under tools/
  sources: { name: string; url: string }[];
  en: { when: string; title: string; desc: string; checks: string[] };
  zh: { when: string; title: string; desc: string; checks: string[] };
  vi: { when: string; title: string; desc: string; checks: string[] };
  ko?: { when: string; title: string; desc: string; checks: string[] };
  ja?: { when: string; title: string; desc: string; checks: string[] };
};

export const STAGES: Stage[] = [
  {
    id: "understand", grades: [1],
    guides: ["education-system", "high-school", "college-types"],
    sources: [{ name: "EducationUSA", url: "https://educationusa.state.gov/" }],
    en: { when: "Grades 9–10", title: "Understand the system",
      desc: "Learn how U.S. education works: what high school looks like, and how research universities, liberal arts colleges and community colleges differ. Think about what you want to study and what kind of place fits you.",
      checks: ["Compare the main types of U.S. colleges", "Talk with your family about goals and budget", "Write down subjects and activities you enjoy"] },
    zh: { when: "初三–高一", title: "了解体系",
      desc: "先弄清楚美国教育是怎么运作的：美国高中是什么样，研究型大学、文理学院和社区学院有什么不同。想清楚你想学什么、适合什么样的环境。",
      checks: ["比较美国大学的主要类型", "和家人聊聊目标与预算", "记下你喜欢的学科和活动"] },
    vi: { when: "Lớp 9–10", title: "Hiểu về hệ thống giáo dục",
      desc: "Tìm hiểu giáo dục Mỹ vận hành thế nào: trung học ở Mỹ ra sao, đại học nghiên cứu, trường khai phóng (liberal arts) và cao đẳng cộng đồng khác nhau thế nào. Suy nghĩ xem bạn muốn học ngành gì và môi trường nào phù hợp với mình.",
      checks: ["So sánh các loại trường đại học chính ở Mỹ", "Trao đổi với gia đình về mục tiêu và ngân sách", "Ghi lại các môn học và hoạt động bạn yêu thích"] }
  },
  {
    id: "academics", grades: [1, 2],
    guides: ["high-school", "summer-programs"],
    sources: [{ name: "AP Students (College Board)", url: "https://apstudents.collegeboard.org/" }],
    en: { when: "Grades 9–11", title: "Build your academic base",
      desc: "Grades matter most. Take courses that challenge you, such as honors, AP or IB where your school offers them, and go deep in a few activities you care about. A summer program can help, but it is never required.",
      checks: ["Keep your grades steady every year", "Choose harder courses in subjects you like", "Commit to two or three activities and record what you do"] },
    zh: { when: "初三–高二", title: "打好学术基础",
      desc: "成绩最重要。在学校开设的范围内，选一些有挑战的课程，比如荣誉课程、AP 或 IB；再深入投入几项你真正在乎的活动。暑期项目可以有帮助，但不是必须的。",
      checks: ["每一年都保持稳定的成绩", "在喜欢的科目上选更难的课", "专注投入两到三项活动，并随时记录"] },
    vi: { when: "Lớp 9–11", title: "Xây nền tảng học tập",
      desc: "Điểm số là quan trọng nhất. Hãy chọn các môn có thử thách như lớp nâng cao (honors), AP hoặc IB nếu trường bạn có, và đầu tư sâu vào một vài hoạt động bạn thật sự yêu thích. Chương trình hè có thể hữu ích nhưng không bắt buộc.",
      checks: ["Giữ điểm số ổn định qua các năm", "Chọn môn khó hơn ở những môn bạn thích", "Tập trung vào hai đến ba hoạt động và ghi lại quá trình"] }
  },
  {
    id: "tests", grades: [1, 2],
    guides: ["sat-act-ap", "english-tests"],
    sources: [
      { name: "TOEFL (ETS)", url: "https://www.ets.org/toefl.html" },
      { name: "SAT (College Board)", url: "https://satsuite.collegeboard.org/sat" }
    ],
    en: { when: "Grades 10–11", title: "Take your tests",
      desc: "Most U.S. colleges ask international students for an English score (TOEFL iBT, IELTS Academic or the Duolingo English Test). Some also require the SAT or ACT, while many are test-optional. Policies change, so check each school's website.",
      checks: ["Take a free practice test to find your level", "Check which tests and policies each target school has", "Register early, since seats fill up"] },
    zh: { when: "高一–高二", title: "考试",
      desc: "大多数美国大学要求国际学生提交英语成绩（托福 TOEFL iBT、雅思学术类 IELTS Academic 或多邻国 Duolingo English Test）。部分学校还要求 SAT 或 ACT，也有很多学校可选择不提交标化成绩（test-optional）。政策常有变化，请以各校官网为准。",
      checks: ["做一次免费模考，了解自己的水平", "查清每所目标学校接受哪些考试、有什么政策", "尽早报名，考位很快就满"] },
    vi: { when: "Lớp 10–11", title: "Thi chứng chỉ",
      desc: "Hầu hết các trường đại học Mỹ yêu cầu học sinh quốc tế nộp điểm tiếng Anh (TOEFL iBT, IELTS Academic hoặc Duolingo English Test). Một số trường còn yêu cầu SAT hoặc ACT, nhiều trường khác không bắt buộc (test-optional). Chính sách có thể thay đổi, vì vậy hãy kiểm tra trên trang web của từng trường.",
      checks: ["Làm một bài thi thử miễn phí để biết trình độ", "Kiểm tra từng trường nhận bài thi nào và chính sách ra sao", "Đăng ký sớm vì chỗ thi nhanh hết"] }
  },
  {
    id: "choose", grades: [2],
    guides: ["college-types", "application-process"],
    tools: ["college-match"],
    sources: [{ name: "EducationUSA", url: "https://educationusa.state.gov/" }],
    en: { when: "Grade 11", title: "Choose your colleges",
      desc: "Build a balanced list of about 8 to 12 schools across reach, match and safety. A school can be an academic safety but a financial reach, so check which schools offer aid to international students.",
      checks: ["Research schools on their official websites", "Compare the full cost of attendance", "Write down every deadline"] },
    zh: { when: "高二", title: "选校",
      desc: "建立一份均衡的名单，大约 8 到 12 所，涵盖冲刺、匹配和保底三档。一所学校可能在学术上是保底，在经济上却是冲刺，所以要确认哪些学校会给国际学生提供资助。",
      checks: ["在学校官网上做调研", "比较总就读费用（cost of attendance）", "记下每一个截止日期"] },
    vi: { when: "Lớp 11", title: "Chọn trường",
      desc: "Lập một danh sách cân bằng khoảng 8 đến 12 trường, gồm nhóm mơ ước, vừa sức và an toàn. Một trường có thể an toàn về học lực nhưng lại là mơ ước về tài chính, vì vậy hãy kiểm tra trường nào hỗ trợ tài chính cho học sinh quốc tế.",
      checks: ["Tìm hiểu trường qua trang web chính thức", "So sánh tổng chi phí học tập (cost of attendance)", "Ghi lại tất cả các hạn nộp"] }
  },
  {
    id: "apply", grades: [3],
    guides: ["application-process"],
    sources: [{ name: "Common App", url: "https://www.commonapp.org/" }],
    en: { when: "Grade 12 · Aug–Jan", title: "Apply",
      desc: "More than 1,200 colleges accept the Common App. You'll need a personal essay, transcripts, teacher recommendations and your test scores. Early deadlines are usually November 1 or 15, and regular deadlines are usually in January.",
      checks: ["Draft and revise your personal essay", "Ask teachers for recommendations early", "Submit a few days before each deadline"] },
    zh: { when: "高三 · 8 月–次年 1 月", title: "申请",
      desc: "1200 多所大学接受 Common App。你需要准备个人文书、成绩单、老师推荐信和考试成绩。早申截止日期通常是 11 月 1 日或 15 日，常规申请通常在 1 月截止。",
      checks: ["撰写并反复修改个人文书", "尽早请老师写推荐信", "在每个截止日期前几天提交"] },
    vi: { when: "Lớp 12 · Tháng 8–1", title: "Nộp hồ sơ",
      desc: "Hơn 1.200 trường đại học chấp nhận Common App. Bạn cần bài luận cá nhân, bảng điểm, thư giới thiệu của giáo viên và điểm thi. Hạn nộp sớm thường là ngày 1 hoặc 15 tháng 11; hạn nộp vòng thường (Regular Decision) phần lớn rơi vào tháng 1.",
      checks: ["Viết và chỉnh sửa bài luận cá nhân", "Nhờ giáo viên viết thư giới thiệu sớm", "Nộp hồ sơ trước hạn vài ngày"] }
  },
  {
    id: "aid", grades: [3],
    guides: ["financial-aid"],
    sources: [{ name: "CSS Profile", url: "https://cssprofile.collegeboard.org/" }],
    en: { when: "Grade 12 · Oct–Feb", title: "Pay for college",
      desc: "Aid for international students is limited but real. Many schools ask for the CSS Profile, some use IDOC to check documents, and some offer merit scholarships you apply for separately. Admission and aid deadlines can differ.",
      checks: ["Confirm which schools give aid to international students", "Complete the CSS Profile if a school requires it", "Prepare your family's financial documents"] },
    zh: { when: "高三 · 10 月–次年 2 月", title: "费用与奖学金",
      desc: "面向国际学生的资助名额有限，但确实存在。很多学校要求提交 CSS Profile，有的还会用 IDOC 核对材料，也有学校提供需要单独申请的绩优奖学金。录取和资助的截止日期可能不同。",
      checks: ["确认哪些学校为国际学生提供资助", "按学校要求填写 CSS Profile", "准备好家庭财务证明材料"] },
    vi: { when: "Lớp 12 · Tháng 10–2", title: "Chi phí và học bổng",
      desc: "Hỗ trợ tài chính cho học sinh quốc tế không nhiều nhưng vẫn có. Nhiều trường yêu cầu CSS Profile, một số dùng IDOC để kiểm tra giấy tờ, và một số có học bổng dựa trên thành tích cần nộp đơn riêng. Hạn nộp hồ sơ tuyển sinh và hạn xin hỗ trợ tài chính có thể khác nhau.",
      checks: ["Xác nhận trường nào hỗ trợ tài chính cho học sinh quốc tế", "Hoàn thành CSS Profile nếu trường yêu cầu", "Chuẩn bị giấy tờ tài chính của gia đình"] }
  },
  {
    id: "visa", grades: [3],
    guides: ["f1-visa"],
    sources: [
      { name: "Study in the States", url: "https://studyinthestates.dhs.gov/" },
      { name: "travel.state.gov", url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" }
    ],
    en: { when: "After admission · Apr–Aug", title: "Get your student visa",
      desc: "After you accept an offer, your school sends you a Form I-20. Pay the SEVIS fee, book your F-1 visa interview, and bring the documents the embassy asks for. Rules depend on your situation, so follow the official websites.",
      checks: ["Receive your Form I-20 from your school", "Pay the SEVIS fee and book your visa interview", "Prepare your documents and answers for the interview"] },
    zh: { when: "拿到录取后 · 4 月–8 月", title: "签证",
      desc: "接受录取后，学校会发给你 I-20 表格。缴纳 SEVIS 费用，预约 F-1 签证面谈，按使馆要求准备材料。具体要求因人而异，请以官方网站为准。",
      checks: ["从学校拿到 I-20 表格", "缴纳 SEVIS 费用并预约签证面谈", "准备好面谈要用的材料和回答"] },
    vi: { when: "Sau khi trúng tuyển · Tháng 4–8", title: "Xin visa du học",
      desc: "Sau khi bạn chấp nhận thư mời nhập học, trường sẽ gửi cho bạn Form I-20. Hãy đóng phí SEVIS, đặt lịch phỏng vấn visa F-1 và mang đủ giấy tờ theo yêu cầu của đại sứ quán. Quy định tùy từng trường hợp, vì vậy hãy làm theo các trang web chính thức.",
      checks: ["Nhận Form I-20 từ trường", "Đóng phí SEVIS và đặt lịch phỏng vấn visa", "Chuẩn bị giấy tờ và câu trả lời cho buổi phỏng vấn"] }
  },
  {
    id: "depart", grades: [3],
    guides: ["before-you-leave"],
    sources: [
      { name: "Study in the States", url: "https://studyinthestates.dhs.gov/" },
      { name: "U.S. Customs and Border Protection", url: "https://www.cbp.gov/travel/international-visitors" }
    ],
    en: { when: "The summer before you go", title: "Get ready to leave",
      desc: "Pack the documents you need at the border, plan your money and phone, and check which items you cannot bring into the U.S. Your school's international student office will also send arrival instructions.",
      checks: ["Keep your passport, visa and I-20 in your carry-on bag", "Plan how you will pay for things in your first weeks", "Check which medicines and foods are restricted"] },
    zh: { when: "出发前的暑假", title: "出发前准备",
      desc: "把入境时要用的证件放好，规划好钱和手机，查清哪些物品不能带进美国。学校的国际学生办公室也会发来抵达须知。",
      checks: ["护照、签证和 I-20 放在随身行李里", "想好头几周怎么付钱", "查清哪些药品和食品受限制"] },
    vi: { when: "Mùa hè trước khi đi", title: "Chuẩn bị lên đường",
      desc: "Chuẩn bị sẵn giấy tờ cần dùng khi nhập cảnh, lên kế hoạch về tiền và điện thoại, và kiểm tra những đồ không được mang vào Mỹ. Văn phòng sinh viên quốc tế của trường cũng sẽ gửi cho bạn hướng dẫn khi mới đến trường.",
      checks: ["Để hộ chiếu, visa và I-20 trong hành lý xách tay", "Lên kế hoạch chi tiêu cho những tuần đầu", "Kiểm tra thuốc và thực phẩm bị hạn chế"] }
  }
];
