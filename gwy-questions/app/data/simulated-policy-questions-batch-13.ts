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
    "答题思路：先亮明态度，再从政策背景、现实意义、执行难点和优化路径展开分析，最后回到岗位职责。作答时既要看到政策回应群众需求、提升治理效能和培育发展动能的积极意义，也要警惕重形式轻实效、资源分配不均、数字鸿沟和层层加码等问题。分析层面可以围绕群众感受、部门协同、财政承受、基层执行和风险防控展开，对策层面则落到前期调研、分类施策、试点优化、跟踪评估、公开解读和兜底保障。结尾要体现公务员的落实意识，强调把政策善意真正转化为可感可及的治理成效。",
  yingjibian:
    "答题思路：先稳现场、再核情况、边处置边沟通、事后复盘。现场处置时要把群众安全、秩序维护和情绪安抚放在首位，快速判断风险范围、影响对象和舆情态势，必要时立即启动预案并联动相关部门。随后同步做好信息核实、分流引导、资源调度和对外回应，避免因口径不一、解释滞后导致次生矛盾。对外回应要坚持实事求是，及时公布进展和补救措施。最后还要从制度、流程、培训和演练角度总结整改，体现风险意识、协同能力和群众工作能力。",
  zuzhiguanli:
    "答题思路：按照明确目标、摸清对象、细化方案、组织实施、总结提升来作答。先向领导确认任务目标、覆盖范围、时间节点和成果要求，再结合对象特点设计执行方案，把人员分工、宣传发动、流程安排、场地物资、技术支持和风险预案考虑周全。执行环节既要突出节点把控和过程反馈，也要重视群众参与感和实际获得感，根据现场情况动态调整。结束后做好数据汇总、意见回收和经验沉淀，把一次性活动转化为可复制、可推广的工作机制，体现统筹协调和落地执行能力。",
  renjiguanxi:
    "答题思路：先摆正心态，再换位思考，随后主动沟通、聚焦工作。面对分歧不能情绪化，也不能给同事贴标签，而是先反思自己在表达方式、推进节奏和信息共享上是否存在不足。沟通中先肯定对方合理顾虑，再围绕共同目标、职责边界和工作标准谈解决办法，尽量把误解澄清、把分工理顺。必要时可以请示领导明确要求或引入第三方协调，但核心仍然是通过协作把事情办成。结尾要体现团队意识、原则性和灵活性。",
  ziworenzhi:
    "答题思路：先谈岗位认知，再谈个人匹配，最后谈成长路径。作答时要把题干中的价值取向和公务员岗位要求结合起来，说明自己认同什么、为什么认同，以及准备如何在实际工作中落实。既要体现责任意识、服务意识、学习能力和执行能力，也要正视自身短板，给出具体可行的提升方式，例如加强基层实践、补齐专业能力、锻炼沟通本领。结尾可落到今后如何在岗位中经受锻炼、持续改进作风、提升综合素养，体现真诚和成长性。",
  qingjingmoni:
    "答题思路：按照先共情、再解释、给方案、做承诺的顺序展开。现场沟通时先稳定对方情绪，表达理解与尊重，再把相关事实、政策依据和办理流程讲清楚，避免生硬说教。随后结合对方关切提出具体可行的解决办法，并明确后续联系人、办理时限和补救措施，让群众感到问题有人管、事情有着落。结尾继续争取理解和配合，必要时留下回访安排，重点体现服务意识、表达能力和现场沟通技巧。",
};

function make(seed: Seed): Question {
  return {
    ...seed,
    typeName: typeNames[seed.type],
    content: `${seed.title}（模拟题风格，结合近期公开政策热点改写整理，用于结构化面试练习。）`,
    referenceAnswer: typeAnswers[seed.type],
    origin: "simulated"
  };
}

export const simulatedPolicyQuestionsBatch13: Question[] = [
  make({ id: "sim-2026-policy-071", year: 2026, province: "国家", type: "zonghefenxi", difficulty: "medium", title: "一些地方开放公共数据用于便民服务，有人期待提升办事效率，也有人担心个人信息泄露和数据使用边界不清。请谈谈你的看法。" }),
  make({ id: "sim-2026-policy-072", year: 2026, province: "浙江", type: "zonghefenxi", difficulty: "medium", title: "有地方为减轻基层负担整合检查考核，但部分群众担心检查减少后问题无人发现。你怎么看？" }),
  make({ id: "sim-2026-policy-073", year: 2026, province: "安徽", type: "zuzhiguanli", difficulty: "medium", title: "县里计划开展农村饮水设施使用情况走访，既要了解水质和供水稳定性，也要听取偏远村民意见。领导交由你负责，你如何组织？" }),
  make({ id: "sim-2026-policy-074", year: 2026, province: "福建", type: "zuzhiguanli", difficulty: "medium", title: "为提高社区无障碍设施使用效果，街道准备组织残障人士、物业和商户共同开展实地体验与问题整改，你如何安排？" }),
  make({ id: "sim-2026-policy-075", year: 2026, province: "湖北", type: "yingjibian", difficulty: "medium", title: "寒潮期间，社区供暖设备故障，居民集中反映室温下降，其中有独居老人和婴幼儿家庭。你是值班人员，怎么办？" }),
  make({ id: "sim-2026-policy-076", year: 2026, province: "贵州", type: "yingjibian", difficulty: "medium", title: "政务服务窗口发现当天已发出的部分办事回执联系方式印错，群众陆续来电询问，现场等候人数也在增加。你如何处理？" }),
  make({ id: "sim-2026-policy-077", year: 2026, province: "辽宁", type: "renjiguanxi", difficulty: "medium", title: "你与同事共同负责整理历史档案，你发现其登记方式可能遗漏部分材料，而同事认为修改流程会耽误进度。你怎么办？" }),
  make({ id: "sim-2026-policy-078", year: 2026, province: "云南", type: "ziworenzhi", difficulty: "medium", title: "基层岗位既有面对群众解决具体问题的机会，也有长期整理台账等琐碎工作。结合自身经历，谈谈你会如何适应。" }),
  make({ id: "sim-2026-policy-079", year: 2026, province: "甘肃", type: "qingjingmoni", difficulty: "medium", title: "村民反映公共交通班次调整后就医不便，认为工作人员没有听取意见。如果由你接待，请现场模拟沟通。" }),
  make({ id: "sim-2026-policy-080", year: 2026, province: "山东", type: "qingjingmoni", difficulty: "medium", title: "企业办事人员误以为一项审批材料可以由窗口直接调取，因材料不全情绪激动。你是窗口工作人员，请现场模拟解释和后续服务。" }),
];
