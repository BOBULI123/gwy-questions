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
    "答题思路：先亮明态度，再从背景、意义、风险和落实路径展开，最后回到岗位职责。完整作答时，要把题干放在公共治理和群众需求中理解，既看到政策导向、作风转变和治理创新的积极价值，也看到执行中可能出现的标准不清、资源错配、形式主义和群众感受不强等问题。对策上可以从加强调研、细化规则、分类施策、协同推进、动态评估等方面作答。结尾要体现公务员的政治站位、治理视角和落地执行意识，避免空泛表态。",
  yingjibian:
    "答题思路：稳现场、核情况、快处置、再复盘。完整作答时，先把维护秩序和安抚情绪放在前面，防止矛盾升级；随后快速核实事实、影响范围和核心诉求，区分哪些问题能现场解决、哪些需要联动上报。处置过程中要同步做好解释沟通、信息记录和资源调配，必要时立即启动预案。事后还要总结制度、流程和应急机制中的短板，形成整改闭环，体现临场应对、风险意识和群众工作能力。",
  zuzhiguanli:
    "答题思路：明确目标、摸清对象、细化方案、组织实施、总结提升。完整作答时，要先向领导确认任务目标、对象范围、时间节点和成果要求，再围绕人员分工、宣传动员、流程安排、物资保障和风险预案制定可执行方案。实施阶段要突出节奏把控、现场调度和过程反馈，确保活动既有覆盖面也有实际效果。结束后及时汇总数据、问题和经验，形成总结材料并推动成果转化，体现计划性、统筹力和执行力。",
  renjiguanxi:
    "答题思路：摆正心态、换位思考、主动沟通、聚焦任务。完整作答时，要避免把工作分歧情绪化、对立化，先反思自己在表达方式、节奏安排或信息传递上是否存在不足。随后通过坦诚交流了解对方顾虑，肯定合理部分，再围绕共同目标、职责边界和工作标准提出解决方案。必要时可以请示领导或引入第三方协助协调，但核心仍然是把事情办成、把关系理顺，体现团队意识、原则性和灵活性。",
  ziworenzhi:
    "答题思路：先谈岗位认知，再谈个人匹配，最后谈提升方向。完整作答时，要把题干中的价值判断和岗位要求结合起来，说明自己认同什么、为什么认同，以及如何在实际工作中避免片面化。既要体现责任意识、服务意识、学习能力和执行能力，也要正视自身短板，给出可操作的提升路径。结尾可以落到今后如何在实践中接受锻炼、改进作风、提升综合素养上，体现真诚和成长性。",
  qingjingmoni:
    "答题思路：先共情、再解释、给方案、做承诺。完整作答时，开场要先安抚对象情绪，表达理解和尊重，再把相关事实、政策和流程讲清楚，避免生硬说教。随后结合对方关切提出具体可行的处理办法，并明确后续联系人、办理时限或补救措施，让沟通有结果、有闭环。结尾继续稳定情绪、争取理解和配合，重点体现服务意识、表达能力和现场沟通技巧。"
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

const sourceUrl = "https://ahbxgwy.com/item/24959.html?displaymode=pc";

export const verifiedRealQuestionsBatch5: Question[] = [
  make({
    id: "real-2025-haiguan-017",
    year: 2025,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title:
      "2024年是新中国成立75周年。请结合一个令你印象深刻的事例，围绕伟大成就、伟大事业和伟大成绩，谈谈对你的启发。",
    sourceName: "博学教育公开回忆题：2025年2月25日国家公务员面试题（海关系统）",
    sourceUrl
  }),
  make({
    id: "real-2025-haiguan-018",
    year: 2025,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "hard",
    title:
      "某国调整了进口玩具通关要求。为避免辖区企业出口违规、减少损失并提升安全质量，领导让你制定出口玩具专题调研计划表。你会如何设计调研对象、重点内容和推进方式？",
    sourceName: "博学教育公开回忆题：2025年2月25日国家公务员面试题（海关系统）",
    sourceUrl
  }),
  make({
    id: "real-2025-haiguan-019",
    year: 2025,
    province: "国家",
    type: "qingjingmoni",
    difficulty: "medium",
    title:
      "村里修路专项资金只够修一条路。老李主张先修到旅游景点，老张主张先修到果园。假如你是村民代表，请选择支持一方并现场说服另一方。",
    sourceName: "博学教育公开回忆题：2025年2月26日国家公务员面试题（海关系统）",
    sourceUrl
  }),
  make({
    id: "real-2025-haiguan-020",
    year: 2025,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title:
      "围绕“商量决策、村规民约、线上联办”三个基层治理事例，请提炼关键词并谈谈你对基层治理的理解。",
    sourceName: "博学教育公开回忆题：2025年2月27日国家公务员面试题（海关系统）",
    sourceUrl
  }),
  make({
    id: "real-2025-haiguan-021",
    year: 2025,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "medium",
    title:
      "海关组织下属团支部开展“筑梦青春”主题活动，设置“晒责任、秀风采、讲心声”三个环节。请找出活动中可能存在的问题，并提出改进措施。",
    sourceName: "博学教育公开回忆题：2025年2月27日国家公务员面试题（海关系统）",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-017",
    year: 2024,
    province: "国家",
    type: "ziworenzhi",
    difficulty: "medium",
    title:
      "以“红其拉甫海关”回信为背景，请结合海关青年关员的工作情景，拟定一个标题，并谈谈如何成长为“新时代海关青年”。",
    sourceName: "博学教育公开回忆题：2024年2月28日国考海关面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-018",
    year: 2024,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "medium",
    title:
      "某学校计划评选“校园十佳社团”。请围绕评选指标拟定至少两个评价标准，说明原因，并设计评选方式。",
    sourceName: "博学教育公开回忆题：2024年2月28日国考海关面试题",
    sourceUrl
  }),
  make({
    id: "real-2024-haiguan-019",
    year: 2024,
    province: "国家",
    type: "renjiguanxi",
    difficulty: "hard",
    title:
      "小李长期在窗口岗位，工作压力大、部门协同难，前两天又因被举报受到批评。他找到你，提出想和你调岗位。你会如何劝说他？",
    sourceName: "博学教育公开回忆题：2024年2月29日国考海关面试题",
    sourceUrl
  }),
  make({
    id: "real-2023-haiguan-004",
    year: 2023,
    province: "国家",
    type: "qingjingmoni",
    difficulty: "medium",
    title:
      "海关准备开展智慧口岸监管试点，需要成立专班。现在科长准备推荐老孙或小天参与，你也希望争取这个机会。请现场模拟说服领导同意你参加。",
    sourceName: "博学教育公开回忆题：2023年4月12日国家公务员面试题（海关系统）",
    sourceUrl
  }),
  make({
    id: "real-2022-haiguan-001",
    year: 2022,
    province: "国家",
    type: "yingjibian",
    difficulty: "hard",
    title:
      "你是驻村干部，村旁公路上一辆货车侧翻，司机受伤，有毒工业盐撒落一地，部分村民不了解情况正在捡拾，现场还出现交通拥堵和争吵。此时你怎么办？",
    sourceName: "博学教育公开回忆题：2022年7月3日国家公务员考试面试题（海关真题）",
    sourceUrl
  })
];
