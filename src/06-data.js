var EDUSA = {name:"EducationUSA", url:"https://educationusa.state.gov/"};
var STEPS = window.PF_STEPS = [
{stages:[1], src:EDUSA,
 en:{when:"Grade 9–10", title:"Explore your options", desc:"Learn how U.S. colleges differ: research universities, liberal arts colleges and community colleges. Think about what you want to study and what kind of place fits you.", checks:["Compare the main types of U.S. colleges","Talk with your family about goals and budget","Write down subjects and activities you enjoy"]},
 zh:{when:"初三–高一", title:"了解你的选择", desc:"了解美国大学的不同类型：研究型大学、文理学院和社区学院。想清楚你想学什么、适合什么样的环境。", checks:["比较美国大学的主要类型","和家人聊聊目标与预算","记下你喜欢的学科和活动"]},
 vi:{when:"Lớp 9–10", title:"Tìm hiểu các lựa chọn", desc:"Tìm hiểu sự khác nhau giữa các trường ở Mỹ: đại học nghiên cứu, trường khai phóng (liberal arts) và cao đẳng cộng đồng. Suy nghĩ xem bạn muốn học ngành gì và môi trường nào phù hợp với mình.", checks:["So sánh các loại trường đại học chính ở Mỹ","Trao đổi với gia đình về mục tiêu và ngân sách","Ghi lại các môn học và hoạt động bạn yêu thích"]}},
{stages:[1,2], src:{name:"TOEFL (ETS)", url:"https://www.ets.org/toefl.html"},
 en:{when:"Grade 10–11", title:"Prove your English", desc:"Most U.S. colleges ask international students for an English test score. Common choices are TOEFL iBT, IELTS Academic and the Duolingo English Test.", checks:["Take a free practice test to find your level","Check which tests your target schools accept","Keep practicing with Co&Learn's English resources"]},
 zh:{when:"高一–高二", title:"证明你的英语水平", desc:"大多数美国大学要求国际学生提交英语成绩。常见考试有托福（TOEFL iBT）、雅思学术类（IELTS Academic）和多邻国英语测试（Duolingo English Test）。", checks:["做一次免费模考，了解自己的水平","查清目标学校接受哪些考试","用 Co&Learn 的英语资源持续练习"]},
 vi:{when:"Lớp 10–11", title:"Chứng minh trình độ tiếng Anh", desc:"Hầu hết các trường đại học Mỹ yêu cầu học sinh quốc tế nộp điểm thi tiếng Anh. Các bài thi phổ biến gồm TOEFL iBT, IELTS Academic và Duolingo English Test.", checks:["Làm một bài thi thử miễn phí để biết trình độ","Kiểm tra trường bạn nhắm tới chấp nhận bài thi nào","Luyện tập đều đặn với tài nguyên tiếng Anh của Co&Learn"]}},
{stages:[1,2], src:EDUSA,
 en:{when:"Grade 9–11", title:"Build your profile", desc:"Grades matter most. Then go deep in a few activities you care about, such as clubs, projects, volunteering or competitions.", checks:["Keep your grades steady every year","Commit to two or three activities","Record awards and hours as you go"]},
 zh:{when:"初三–高二", title:"打造个人背景", desc:"成绩最重要。在此基础上，深入投入几项你真正在乎的活动，比如社团、项目、志愿服务或竞赛。", checks:["每一年都保持稳定的成绩","专注投入两到三项活动","随时记录奖项和服务时长"]},
 vi:{when:"Lớp 9–11", title:"Xây dựng hồ sơ cá nhân", desc:"Điểm số là quan trọng nhất. Sau đó, hãy đầu tư sâu vào một vài hoạt động bạn thật sự yêu thích như câu lạc bộ, dự án, tình nguyện hoặc các cuộc thi.", checks:["Giữ điểm số ổn định qua các năm","Tập trung vào hai đến ba hoạt động","Ghi lại giải thưởng và số giờ hoạt động"]}},
{stages:[2], src:{name:"SAT (College Board)", url:"https://satsuite.collegeboard.org/sat"},
 en:{when:"Grade 11", title:"Plan for the SAT or ACT", desc:"Some colleges require the SAT or ACT, and many are test-optional. Policies change, so check each school's website.", checks:["Check the testing policy of each school","Register early, since seats fill up","Plan for one or two attempts"]},
 zh:{when:"高二", title:"规划 SAT 或 ACT", desc:"部分大学要求 SAT 或 ACT，也有很多学校可以不提交成绩（test-optional）。政策常有变化，请以各校官网为准。", checks:["查清每所学校的考试政策","尽早报名，考位很快就满","计划考一到两次"]},
 vi:{when:"Lớp 11", title:"Lên kế hoạch thi SAT hoặc ACT", desc:"Một số trường yêu cầu SAT hoặc ACT, nhiều trường khác không bắt buộc (test-optional). Chính sách thay đổi thường xuyên, hãy kiểm tra trên website của từng trường.", checks:["Kiểm tra chính sách thi của từng trường","Đăng ký sớm vì chỗ thi nhanh hết","Dự tính thi một hoặc hai lần"]}},
{stages:[2], src:EDUSA, cta:"match",
 en:{when:"Grade 11", title:"Build your college list", desc:"Choose about 8 to 12 schools across reach, match and likely. As an international student, check which schools offer financial aid to you.", checks:["Research schools on their official websites","Compare the full cost of attendance","Write down every deadline"]},
 zh:{when:"高二", title:"确定选校名单", desc:"选择大约 8 到 12 所学校，涵盖冲刺、匹配和保底三档。作为国际学生，要特别确认哪些学校会给你提供经济资助。", checks:["在学校官网上做调研","比较总就读费用（cost of attendance）","记下每一个截止日期"]},
 vi:{when:"Lớp 11", title:"Lập danh sách trường", desc:"Chọn khoảng 8 đến 12 trường, chia thành nhóm mơ ước, vừa sức và an toàn. Là học sinh quốc tế, hãy kiểm tra trường nào có hỗ trợ tài chính cho bạn.", checks:["Tìm hiểu trường qua website chính thức","So sánh tổng chi phí học tập (cost of attendance)","Ghi lại tất cả các hạn nộp"]}},
{stages:[3], src:{name:"Common App", url:"https://www.commonapp.org/"},
 en:{when:"Grade 12 · Aug–Jan", title:"Submit your applications", desc:"Most schools accept the Common App. You'll need a personal essay, transcripts, teacher recommendations and your test scores. Early deadlines are usually November 1 or 15, and regular deadlines are usually in January.", checks:["Draft and revise your personal essay","Ask teachers for recommendations early","Submit a few days before each deadline"]},
 zh:{when:"高三 · 8月–次年1月", title:"提交申请", desc:"大多数学校接受 Common App。你需要准备个人文书、成绩单、老师推荐信和考试成绩。早申截止日期通常是 11 月 1 日或 15 日，常规申请通常在 1 月截止。", checks:["撰写并反复修改个人文书","尽早请老师写推荐信","在每个截止日期前几天提交"]},
 vi:{when:"Lớp 12 · Tháng 8–1", title:"Nộp hồ sơ", desc:"Hầu hết các trường chấp nhận Common App. Bạn cần bài luận cá nhân, bảng điểm, thư giới thiệu của giáo viên và điểm thi. Hạn nộp sớm thường là ngày 1 hoặc 15 tháng 11, hạn nộp thường kỳ thường vào tháng 1.", checks:["Viết và chỉnh sửa bài luận cá nhân","Nhờ giáo viên viết thư giới thiệu sớm","Nộp hồ sơ trước hạn vài ngày"]}},
{stages:[3], src:{name:"CSS Profile", url:"https://cssprofile.collegeboard.org/"},
 en:{when:"Grade 12 · Oct–Feb", title:"Apply for financial aid", desc:"Aid for international students is limited but real. Many schools ask for the CSS Profile, and some offer merit scholarships you apply for separately.", checks:["Confirm which schools give aid to international students","Complete the CSS Profile if a school requires it","Prepare your family's financial documents"]},
 zh:{when:"高三 · 10月–次年2月", title:"申请奖学金与助学金", desc:"面向国际学生的资助名额有限，但确实存在。很多学校要求提交 CSS Profile，也有学校提供需要单独申请的奖学金。", checks:["确认哪些学校为国际学生提供资助","按学校要求填写 CSS Profile","准备好家庭财务证明材料"]},
 vi:{when:"Lớp 12 · Tháng 10–2", title:"Xin hỗ trợ tài chính", desc:"Hỗ trợ tài chính cho học sinh quốc tế có hạn nhưng vẫn có thật. Nhiều trường yêu cầu nộp CSS Profile, một số trường có học bổng dựa trên thành tích cần nộp đơn riêng.", checks:["Xác nhận trường nào hỗ trợ tài chính cho học sinh quốc tế","Hoàn thành CSS Profile nếu trường yêu cầu","Chuẩn bị giấy tờ tài chính của gia đình"]}},
{stages:[3], src:{name:"Study in the States", url:"https://studyinthestates.dhs.gov/"},
 en:{when:"Grade 12 · Apr–Aug", title:"Get your visa and go", desc:"After you accept an offer, your school sends you a Form I-20. Pay the SEVIS fee, book your F-1 visa interview, and get ready for life in the U.S.", checks:["Receive your Form I-20 from your school","Pay the SEVIS fee and book your visa interview","Prepare for the interview and your arrival"]},
 zh:{when:"高三 · 4月–8月", title:"办理签证，准备出发", desc:"接受录取后，学校会寄给你 I-20 表格。缴纳 SEVIS 费用，预约 F-1 签证面试，然后为在美国的生活做准备。", checks:["从学校拿到 I-20 表格","缴纳 SEVIS 费并预约签证面试","准备面试和抵达后的生活"]},
 vi:{when:"Lớp 12 · Tháng 4–8", title:"Xin visa và lên đường", desc:"Sau khi nhận lời mời nhập học, trường sẽ gửi cho bạn mẫu I-20. Đóng phí SEVIS, đặt lịch phỏng vấn visa F-1 và chuẩn bị cho cuộc sống tại Mỹ.", checks:["Nhận mẫu I-20 từ trường","Đóng phí SEVIS và đặt lịch phỏng vấn visa","Chuẩn bị cho buổi phỏng vấn và ngày đến Mỹ"]}}
];

var RES = window.PF_RES = [
{type:"guide", tags:["china","vietnam"],
 en:{t:"Month-by-month application timeline", d:"What to do each month of Grade 11 and 12, from test dates to decision day."},
 zh:{t:"逐月申请时间表", d:"高二、高三每个月该做什么，从考试日期到放榜日。"},
 vi:{t:"Lịch nộp hồ sơ theo từng tháng", d:"Việc cần làm mỗi tháng trong lớp 11 và 12, từ ngày thi đến ngày nhận kết quả."}},
{type:"official", tags:["china","vietnam"], url:"https://educationusa.state.gov/",
 en:{t:"Find an EducationUSA adviser", d:"Free, official advising supported by the U.S. Department of State, with advisers in both China and Vietnam."},
 zh:{t:"查找 EducationUSA 顾问", d:"由美国国务院支持的免费官方咨询，在中国和越南都设有顾问。"},
 vi:{t:"Tìm cố vấn EducationUSA", d:"Tư vấn chính thức, miễn phí do Bộ Ngoại giao Hoa Kỳ hỗ trợ, có cố vấn ở cả Việt Nam và Trung Quốc."}},
{type:"partner", tags:["china","english"],
 en:{t:"English learning with Co&Learn", d:"Lessons and practice materials from our partner nonprofit in China."},
 zh:{t:"Co&Learn 英语学习资源", d:"来自我们在中国的非营利合作伙伴的课程与练习材料。"},
 vi:{t:"Học tiếng Anh cùng Co&Learn", d:"Bài học và tài liệu luyện tập từ tổ chức phi lợi nhuận đối tác của chúng tôi tại Trung Quốc."}},
{type:"guide", tags:["china"],
 en:{t:"Applying from a Chinese high school", d:"Transcripts, school reports and translations: what public and international schools in China need to prepare."},
 zh:{t:"从中国高中申请美国大学", d:"成绩单、学校报告和翻译件：普通高中和国际学校分别需要准备什么。"},
 vi:{t:"Nộp hồ sơ từ trường THPT ở Trung Quốc", d:"Bảng điểm, báo cáo của trường và bản dịch: trường công lập và trường quốc tế ở Trung Quốc cần chuẩn bị gì."}},
{type:"guide", tags:["vietnam"],
 en:{t:"Applying from a Vietnamese high school", d:"Translating your học bạ, getting school documents ready, and preparing for the visa interview in Hanoi or Ho Chi Minh City."},
 zh:{t:"从越南高中申请美国大学", d:"翻译成绩册（học bạ）、准备学校文件，以及在河内或胡志明市参加签证面试。"},
 vi:{t:"Nộp hồ sơ từ trường THPT ở Việt Nam", d:"Dịch học bạ, chuẩn bị giấy tờ của trường và chuẩn bị phỏng vấn visa tại Hà Nội hoặc TP. Hồ Chí Minh."}},
{type:"guide", tags:["english","china","vietnam"],
 en:{t:"English tests compared", d:"Format, scoring and cost of TOEFL, IELTS and Duolingo, with links to free official practice."},
 zh:{t:"三大英语考试对比", d:"托福、雅思、多邻国的题型、计分和费用对比，附官方免费练习链接。"},
 vi:{t:"So sánh các bài thi tiếng Anh", d:"Định dạng, cách tính điểm và chi phí của TOEFL, IELTS và Duolingo, kèm đường dẫn luyện tập miễn phí chính thức."}},
{type:"opportunity", tags:["china","vietnam"],
 en:{t:"Colleges that give aid to international students", d:"A list we check every year, with each school's aid policy and deadline."},
 zh:{t:"为国际学生提供资助的大学", d:"我们每年核对一次的名单，包含各校的资助政策和截止日期。"},
 vi:{t:"Các trường hỗ trợ tài chính cho học sinh quốc tế", d:"Danh sách được chúng tôi kiểm tra mỗi năm, kèm chính sách hỗ trợ và hạn nộp của từng trường."}},
{type:"official", tags:["china","vietnam"], url:"https://studyinthestates.dhs.gov/",
 en:{t:"Study in the States: I-20 and F-1", d:"The U.S. government's guide to student visas, the SEVIS fee and arriving on campus."},
 zh:{t:"Study in the States：I-20 与 F-1", d:"美国政府关于学生签证、SEVIS 费用和入学报到的官方指南。"},
 vi:{t:"Study in the States: I-20 và F-1", d:"Hướng dẫn chính thức của chính phủ Mỹ về visa du học, phí SEVIS và ngày nhập học."}},
{type:"opportunity", tags:["china","vietnam","english"],
 en:{t:"Summer programs and competitions", d:"Free and low-cost programs we've checked that accept students from China and Vietnam."},
 zh:{t:"夏校与竞赛", d:"我们核实过的免费或低价项目，接受中国和越南学生申请。"},
 vi:{t:"Chương trình hè và cuộc thi", d:"Các chương trình miễn phí hoặc chi phí thấp đã được kiểm chứng, nhận học sinh Việt Nam và Trung Quốc."}}
];

/* Cover art + tint per resource, then order the list so the wide "featured" cards (positions 0, 3, 7) fill full rows. */
(function(){
  var meta = [["timeline","lav"],["edusa","sky"],["colearn","mint"],["cn","peach"],["vn","mint"],["tests","butter"],["aid","butter"],["sits","lav"],["summer","peach"]];
  RES.forEach(function(r, i){ r.art = meta[i][0]; r.tone = meta[i][1]; });
  var order = [0, 2, 5, 1, 3, 4, 7, 6, 8].map(function(i){ return RES[i]; });
  RES.length = 0; Array.prototype.push.apply(RES, order);
})();
