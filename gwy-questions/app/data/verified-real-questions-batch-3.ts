import type { Question } from "@/lib/question-utils";

type Seed = Omit<Question, "content" | "referenceAnswer" | "origin" | "typeName">;

const typeNames: Record<Question["type"], string> = {
  renjiguanxi: "人际关系",
  yingjibian: "应急应变",
  zonghefenxi: "综合分析",
  zuzhiguanli: "组织管理",
  ziworenzhi: "自我认知",
  qingjingmoni: "情景模拟"
};

const typeAnswers: Record<Question["type"], string> = {
  zonghefenxi:
    "答题思路：先亮明态度，再从背景、积极意义、现实风险和落实路径展开，最后回到治理能力提升。完整答题时，要把题干放进公共治理和群众需求中理解，既看到创新举措、作风转变、效率提升等积极价值，也看到执行中可能出现的标准不清、资源错配、宣传不到位和形式主义等问题。对策上可以从加强调研、完善制度、分类施策、强化协同、优化反馈评估几个方面作答。结尾要落到公务员岗位职责上，体现政策理解和执行落地能力。点题时可强调，好的治理既要有方向感，也要有群众的获得感。",
  yingjibian:
    "答题思路：稳现场、核情况、快处置、再复盘。完整答题时，先把维护秩序和安抚情绪放在前面，避免矛盾升级；随后迅速核实事实、影响范围和核心诉求，分清哪些问题能现场解决，哪些问题需要上报协调。处置过程中要同步做好信息发布、记录留痕和部门联动，避免因信息滞后引发次生舆情。事后要总结系统、流程、值班预案和解释沟通中的短板，形成改进闭环。重点体现临场应对能力、风险意识和群众工作能力。",
  zuzhiguanli:
    "答题思路：明确目标、摸清对象、细化方案、组织实施、总结提升。完整答题时，要先向领导确认任务目标、对象范围、时间节点和成果要求，再围绕人员分工、宣传动员、物资保障、流程安排和风险预案制定可执行方案。实施阶段要突出分类推进、现场调度和过程反馈，确保活动既有覆盖面也有实际效果。结束后要及时汇总数据、问题和经验，形成总结报告并推动成果转化。作答时要体现计划性、统筹力和落地执行力。",
  renjiguanxi:
    "答题思路：先摆正心态，再换位思考，主动沟通，聚焦任务。完整答题时，要避免把工作分歧情绪化、对立化，先反思是否存在沟通方式、节奏安排或信息传递不到位的问题。随后通过坦诚交流了解对方顾虑，肯定合理部分，再围绕共同目标、职责边界和工作标准提出解决方案。必要时可以请示领导或引入第三方协助协调，但核心仍然是把事情办成、把关系理顺。答题要体现团队协作意识、原则性和灵活性。",
  ziworenzhi:
    "答题思路：先谈岗位认识，再谈个人匹配，最后谈提升方向。完整答题时，要把题干中的价值判断和工作取向与公务员岗位要求结合起来，说明自己更认同什么、为什么认同，以及在实际工作中如何避免片面化。既要体现责任意识、执行意识、服务意识，也要体现对短板的清醒认识和后续改进路径。结尾要落到今后如何在实践中锻炼能力、接受监督、不断提升综合素质上。",
  qingjingmoni:
    "答题思路：先共情、再解释、给方案、做承诺。完整答题时，开场要先安抚对象情绪，表达理解和尊重，再把相关事实、政策和流程讲清楚，避免生硬说教。随后结合对方关切提出具体可行的处理办法，并明确后续联系人、办理时限或补救措施，让沟通有结果、有闭环。结尾要继续稳定情绪，争取理解和配合。重点体现服务意识、表达能力和现场沟通技巧。"
};

function make(seed: Seed): Question {
  return {
    ...seed,
    typeName: typeNames[seed.type],
    content: `${seed.title}（公开考生回忆题，题意经整理改写，来源见下方链接。）`,
    referenceAnswer: typeAnswers[seed.type],
    origin: "verified_recall"
  };
}

const sourceUrl = "https://ahbxgwy.com/item/24092.html?displaymode=pc";

export const verifiedRealQuestionsBatch3: Question[] = [
  make({
    id: "real-2024-haiguan-007",
    year: 2024,
    province: "国家",
    type: "qingjingmoni",
    difficulty: "medium",
    title: "地铁车厢里一名孩子持续哭闹，周围乘客不断抱怨，你会如何现场安抚家长和乘客？",
    sourceName: "安徽博学教育公开回忆题：2024年3月5日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-008",
    year: 2024,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title: "人工智能正深刻改变工作方式和生活方式，请结合实际谈谈你的理解。",
    sourceName: "安徽博学教育公开回忆题：2024年3月6日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-009",
    year: 2024,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "hard",
    title: "社区服务满意度问卷目标是80分，但目前只有70多分，领导让你陪同专家入社区调研整改，你怎么组织？",
    sourceName: "安徽博学教育公开回忆题：2024年3月6日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-010",
    year: 2024,
    province: "国家",
    type: "renjiguanxi",
    difficulty: "medium",
    title: "你负责活动摄影配合工作，但摄影组长不愿接受你的安排，影响整体进度，你会如何沟通？",
    sourceName: "安徽博学教育公开回忆题：2024年3月6日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-011",
    year: 2024,
    province: "国家",
    type: "ziworenzhi",
    difficulty: "medium",
    title: "有人埋头干事，有人善于汇报展示。你更认同哪一种工作状态？请说明理由。",
    sourceName: "安徽博学教育公开回忆题：2024年3月7日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-012",
    year: 2024,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "medium",
    title: "住建部门要开展电动自行车充电设施安全排查整治，若由你负责，你会怎么推进？",
    sourceName: "安徽博学教育公开回忆题：2024年3月7日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-013",
    year: 2024,
    province: "国家",
    type: "qingjingmoni",
    difficulty: "medium",
    title: "班级春游临近，家长对活动地点意见分歧很大。作为组织者，请你现场模拟沟通。",
    sourceName: "安徽博学教育公开回忆题：2024年3月7日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-014",
    year: 2024,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title: "有人用“油茶”和“体彩”作类比谈发展思路，请结合这类比喻谈谈你对因地制宜推动工作的理解。",
    sourceName: "安徽博学教育公开回忆题：2024年3月9日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-015",
    year: 2024,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "medium",
    title: "单位准备组织学生走进社区，帮助老年人学习使用人工智能工具，你会如何组织这次实践活动？",
    sourceName: "安徽博学教育公开回忆题：2024年3月9日海关系统面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-016",
    year: 2024,
    province: "国家",
    type: "yingjibian",
    difficulty: "hard",
    title: "婚姻登记大厅系统突发故障，大量新人滞留，现场还有人直播吐槽，你会如何应对？",
    sourceName: "安徽博学教育公开回忆题：2024年3月10日海关系统面试题",
    sourceUrl
  })
];
