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
    "答题思路：先亮明态度，再从背景、意义、风险和落实路径展开，最后回到岗位职责。完整作答时，要把题干放在公共治理和群众需求中理解，既看到政策导向、发展机遇和治理创新的积极价值，也看到执行中可能出现的标准不清、资源错配、形式主义和群众感受不强等问题。对策上可以从加强调研、细化规则、分类施策、协同推进和动态评估等方面作答。结尾要体现公务员的政治站位、治理视角和落地执行意识，避免空泛表态。",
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
    content: `${seed.title}（模拟题风格，结合近期政策热点改写整理，用于结构化面试练习。）`,
    referenceAnswer: typeAnswers[seed.type],
    origin: "simulated"
  };
}

export const simulatedPolicyQuestionsBatch6: Question[] = [
  make({
    id: "sim-2026-policy-001",
    year: 2026,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title:
      "当前一些地方提出以人工智能赋能政务服务和传统产业升级。有人认为这是发展新质生产力的关键抓手，也有人担心基层盲目跟风、重建设轻应用。谈谈你的看法。"
  }),
  make({
    id: "sim-2026-policy-002",
    year: 2026,
    province: "广东",
    type: "zuzhiguanli",
    difficulty: "hard",
    title:
      "你所在单位准备围绕低空经济应用开展专题调研，重点了解无人机物流、应急巡查和安全监管的落地情况。领导让你牵头组织，你会如何安排？"
  }),
  make({
    id: "sim-2026-policy-003",
    year: 2026,
    province: "四川",
    type: "yingjibian",
    difficulty: "hard",
    title:
      "汛期期间，一处景区周边正在开展无人机巡查试点，突遇强对流天气导致设备坠落，游客围观拍摄并在网上质疑管理混乱。你在现场负责协调处置，怎么办？"
  }),
  make({
    id: "sim-2026-policy-004",
    year: 2026,
    province: "江苏",
    type: "renjiguanxi",
    difficulty: "medium",
    title:
      "单位正在落实基层减负要求，明确能合并的台账一律合并。但你的同事担心材料减少后上级检查不过关，坚持重复留痕，双方因此产生分歧。你会如何沟通协调？"
  }),
  make({
    id: "sim-2026-policy-005",
    year: 2026,
    province: "浙江",
    type: "ziworenzhi",
    difficulty: "medium",
    title:
      "有人说在人工智能快速发展的背景下，年轻干部最需要的不是单纯会写材料，而是学习能力、服务意识和解决复杂问题的能力。请结合报考岗位谈谈你的理解。"
  }),
  make({
    id: "sim-2026-policy-006",
    year: 2026,
    province: "湖南",
    type: "qingjingmoni",
    difficulty: "medium",
    title:
      "社区准备开设老年人智能设备培训班，帮助老人使用医保码、打车和线上挂号。一位老人当场表示“这些东西太麻烦，我学不会，也不想学”，请现场模拟你如何与他沟通。"
  }),
  make({
    id: "sim-2026-policy-007",
    year: 2026,
    province: "湖北",
    type: "zonghefenxi",
    difficulty: "medium",
    title:
      "在城市更新中，有的居民希望尽快改善居住功能，有的居民强调保留街区记忆和烟火气。你怎么看待城市更新中的“留改拆”关系？"
  }),
  make({
    id: "sim-2026-policy-008",
    year: 2026,
    province: "山东",
    type: "zuzhiguanli",
    difficulty: "medium",
    title:
      "为促进高校毕业生就业，单位准备联合园区企业、人社部门和高校举办一场就业服务专场活动。领导把这项任务交给你，你会怎么组织？"
  }),
  make({
    id: "sim-2026-policy-009",
    year: 2026,
    province: "福建",
    type: "yingjibian",
    difficulty: "hard",
    title:
      "台风过后，政务服务大厅网络中断、线下排队人数激增，部分群众在短视频平台直播吐槽，称“窗口只让等、不办事”。如果你是现场负责人，如何应对？"
  }),
  make({
    id: "sim-2026-policy-010",
    year: 2026,
    province: "河南",
    type: "qingjingmoni",
    difficulty: "medium",
    title:
      "社区幸福食堂准备根据成本变化调整部分菜品价格，几位老人担心以后吃不起，在现场情绪激动地质问工作人员“说好的惠民怎么又涨价”。请现场模拟你的回应。"
  })
];
