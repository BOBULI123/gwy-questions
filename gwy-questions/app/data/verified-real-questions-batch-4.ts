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
    "答题思路：先亮明态度，再从背景、意义、风险和落实路径展开，最后回到岗位职责。完整答题时，要把题干放到公共治理和群众需求中理解，既肯定改革创新、服务提质、效率提升的积极意义，也看到执行中可能出现的标准不清、资源错配、形式主义和群众感知不足等问题。对策上可以从加强调研、分类施策、完善机制、协同推进、动态评估等方面作答。结尾要体现公务员的政策理解力、执行力和为民服务意识，避免空泛表态。",
  yingjibian:
    "答题思路：稳现场、核情况、分层处置、复盘提升。完整答题时，要先把维护秩序和安抚情绪放在前面，防止矛盾升级；随后快速核实事实、影响范围和核心诉求，区分哪些问题可以现场解决、哪些需要上报联动。处置过程中要同步做好解释沟通、信息记录和资源调配，必要时启动预案、请求支援。事后还要总结制度、流程和值班机制中的短板，形成整改闭环，体现临场应对、风险意识和群众工作能力。",
  zuzhiguanli:
    "答题思路：明确目标、摸清对象、细化方案、组织实施、总结转化。完整答题时，要先向领导确认任务目标、对象范围、时间节点和成果要求，再围绕人员分工、宣传动员、流程安排、物资保障和风险预案制定可执行方案。实施阶段要突出节奏把控、现场调度和过程反馈，确保活动既有覆盖面也有实际效果。结束后及时汇总数据、问题和经验，形成总结材料并推动成果转化，体现计划性、统筹力和执行力。",
  renjiguanxi:
    "答题思路：端正心态、换位思考、主动沟通、聚焦任务。完整答题时，要避免把工作分歧情绪化、对立化，先反思是不是自己在表达方式、节奏安排或信息传递上存在不足。随后通过坦诚沟通了解对方顾虑，肯定合理部分，再围绕共同目标、职责边界和工作标准提出解决方案。必要时可以请示领导或引入第三方协助协调，但核心仍然是把事情办成、把关系理顺，体现团队意识、原则性和灵活性。",
  ziworenzhi:
    "答题思路：先谈岗位认知，再谈个人匹配，最后谈提升方向。完整答题时，要把题干中的价值判断和岗位要求结合起来，说明自己认同什么、为什么认同，以及如何在实际工作中避免片面化。既要体现责任意识、服务意识、学习能力和执行能力，也要正视自身短板，给出可操作的提升路径。结尾可以落到今后如何在实践中接受锻炼、改进作风、提升综合素养上，体现真诚和成长性。",
  qingjingmoni:
    "答题思路：先共情、再解释、给方案、做承诺。完整答题时，开场要先安抚对象情绪，表达理解和尊重，再把相关事实、政策和流程讲清楚，避免生硬说教。随后结合对方关切提出具体可行的处理办法，并明确后续联系人、办理时限或补救措施，让沟通有结果、有闭环。结尾继续稳定情绪、争取理解和配合，重点体现服务意识、表达能力和现场沟通技巧。"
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

const waterSource = "https://ahbxgwy.com/item/24100.html?displaymode=pc";
const customsSource = "https://ahbxgwy.com/item/24959.html?displaymode=pc";

export const verifiedRealQuestionsBatch4: Question[] = [
  make({
    id: "real-2025-water-005",
    year: 2025,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title: "有观点认为现代水网建设既要追求工程联通，也要兼顾生态保护和民生感受。请谈谈你的理解。",
    sourceName: "安徽博学教育公开回忆题：2025年3月6日水利部直属系统面试题",
    sourceUrl: waterSource
  }),
  make({
    id: "real-2025-water-006",
    year: 2025,
    province: "国家",
    type: "renjiguanxi",
    difficulty: "medium",
    title: "推进水资源调配项目时，上下游群众诉求不一致，协作单位也各有立场。如果由你负责沟通协调，你会怎么做？",
    sourceName: "安徽博学教育公开回忆题：2025年3月6日水利部直属系统面试题",
    sourceUrl: waterSource
  }),
  make({
    id: "real-2025-water-007",
    year: 2025,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "medium",
    title: "单位准备围绕防汛度汛开展一次全流程实战演练，领导让你牵头组织，你会如何安排？",
    sourceName: "安徽博学教育公开回忆题：2025年3月6日水利部直属系统面试题",
    sourceUrl: waterSource
  }),
  make({
    id: "real-2023-water-004",
    year: 2023,
    province: "国家",
    type: "yingjibian",
    difficulty: "hard",
    title: "你带队外出调研时，两名新同事没有按时到达集合点，电话一时联系不上，后续行程又很紧。你会怎么处置？",
    sourceName: "安徽博学教育公开回忆题：2023年3月2日水利部直属系统面试题",
    sourceUrl: waterSource
  }),
  make({
    id: "real-2025-haiguan-011",
    year: 2025,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title: "在庆祝中华全国总工会成立75周年之际，有人谈到‘榜样带动、平凡坚守、岗位建功’。请结合实际谈谈启示。",
    sourceName: "安徽博学教育公开回忆题：2025年2月25日至28日海关系统面试题",
    sourceUrl: customsSource
  }),
  make({
    id: "real-2025-haiguan-012",
    year: 2025,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "hard",
    title: "你负责一项出口玩具企业调研，准备向企业发送补充信息表。为了保证回收质量和调研实效，你会如何设计并推进这项工作？",
    sourceName: "安徽博学教育公开回忆题：2025年2月25日至28日海关系统面试题",
    sourceUrl: customsSource
  }),
  make({
    id: "real-2025-haiguan-013",
    year: 2025,
    province: "国家",
    type: "qingjingmoni",
    difficulty: "medium",
    title: "单位备战技能竞赛，原定队员临时被抽调，另一名同事对替补安排有情绪。请现场模拟你与这名同事的沟通。",
    sourceName: "安徽博学教育公开回忆题：2025年2月25日至28日海关系统面试题",
    sourceUrl: customsSource
  }),
  make({
    id: "real-2025-haiguan-014",
    year: 2025,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title: "有人提出要给干部网络行为列出‘正面清单’和‘负面清单’。你怎么看？",
    sourceName: "安徽博学教育公开回忆题：2025年2月25日至28日海关系统面试题",
    sourceUrl: customsSource
  }),
  make({
    id: "real-2025-haiguan-015",
    year: 2025,
    province: "国家",
    type: "zuzhiguanli",
    difficulty: "medium",
    title: "如果由你组织一次‘学先进、强作风、重实践’主题教育实践活动，你认为重点环节有哪些？",
    sourceName: "安徽博学教育公开回忆题：2025年2月25日至28日海关系统面试题",
    sourceUrl: customsSource
  }),
  make({
    id: "real-2025-haiguan-016",
    year: 2025,
    province: "国家",
    type: "ziworenzhi",
    difficulty: "medium",
    title: "一名大学生竞聘博物馆讲解员，需要准备一段能够体现岗位理解和个人优势的应聘宣言。请谈谈你会如何作答。",
    sourceName: "安徽博学教育公开回忆题：2025年2月25日至28日海关系统面试题",
    sourceUrl: customsSource
  })
];
