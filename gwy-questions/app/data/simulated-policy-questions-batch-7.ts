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
    "答题思路：先明确态度，再围绕政策背景、现实价值、执行难点和优化路径展开。作答时既要看到政策回应群众需求、提升治理效能和促进高质量发展的积极意义，也要注意基层推进中可能出现的一刀切、资源错配、宣传先行但服务滞后等问题。分析层面可以从群众感受、部门协同、制度设计、技术赋能和风险防控几个维度展开，对策层面要落到先调研摸清底数、再分类施策、同步公开解读、建立反馈闭环和持续评估纠偏。结尾要体现公职人员的治理视角，强调把好事办好、把实事办实，避免空泛表态。",
  yingjibian:
    "答题思路：突出“先稳现场、再核情况、边处置边沟通、事后复盘”。作答时先把群众安全、秩序维护和情绪安抚放在最前面，快速判断风险范围、影响对象和舆情态势，必要时立即启动预案并联动相关部门。现场处置中既要有分工，也要有统一口径，做到信息核实、资源调度、问题回应同步推进，防止小问题拖成大舆情。对外回应要坚持实事求是，不回避、不夸大，及时公布进展和补救措施。最后要从制度、流程、培训和演练层面复盘整改，体现风险意识、应变能力和为民服务导向。",
  zuzhiguanli:
    "答题思路：按照“明确目标、摸清对象、细化方案、组织实施、总结提升”来答。先向领导确认任务目标、覆盖范围、时间节点和成果要求，再根据对象特点设计实施方案，把人员分工、宣传动员、流程安排、场地物资、技术支持和风险预案都考虑进去。执行环节要突出节点管控和过程反馈，及时根据现场情况做动态调整，确保活动既有参与度也有实际效果。结束后要做好数据汇总、意见回收和经验沉淀，把一次性活动转化为可复制的机制成果，体现统筹协调、资源整合和落地执行能力。",
  renjiguanxi:
    "答题思路：先摆正心态，再换位思考，随后主动沟通、聚焦工作目标。面对分歧时不能情绪化，更不能简单给同事贴标签，而要先反思自己在表达方式、节奏安排和信息共享上有没有不足。沟通中先肯定对方的合理顾虑，再围绕共同目标、职责边界和工作标准谈办法，尽量把误解澄清、把分工理顺。必要时可以请示领导明确要求，但核心仍然是通过协作把事情办成。结尾要体现团队意识、原则性和灵活性，做到既维护关系又推动工作。",
  ziworenzhi:
    "答题思路：先谈岗位认知，再谈个人匹配，最后谈成长路径。作答时要把题干里的价值取向和公务员岗位要求结合起来，说明自己认同什么、为什么认同，以及准备如何在实际工作中落实。既要展现责任意识、服务意识、学习能力和执行能力，也要正视自身短板，给出具体可行的提升方式，例如加强基层实践、补齐专业能力、锤炼沟通本领。结尾可以落到今后如何在工作中经受锻炼、持续改进作风、提升综合素养，体现真诚和成长性。",
  qingjingmoni:
    "答题思路：按照“先共情、再解释、给方案、做承诺”的顺序展开。现场沟通时先稳定对方情绪，表达理解与尊重，再把相关事实、政策依据和办理流程讲清楚，避免生硬说教。随后结合对方关切提出具体可行的解决办法，并明确后续联系人、办理时限和补救措施，让群众感到问题有人管、事情有着落。结尾继续争取理解和配合，必要时留下回访安排，重点体现服务意识、表达能力和现场沟通技巧。"
};

function make(seed: Seed): Question {
  return {
    ...seed,
    typeName: typeNames[seed.type],
    content: `${seed.title}（模拟题风格，结合公开政策热点改写整理，用于结构化面试练习。）`,
    referenceAnswer: typeAnswers[seed.type],
    origin: "simulated"
  };
}

export const simulatedPolicyQuestionsBatch7: Question[] = [
  make({
    id: "sim-2026-policy-011",
    year: 2026,
    province: "国家",
    type: "zonghefenxi",
    difficulty: "medium",
    title:
      "今年多地围绕提振消费推出以旧换新、便民生活圈、服务消费扩容等举措。有人认为关键是“发券补贴”，也有人认为核心在于提升公共服务和消费环境。谈谈你的看法。"
  }),
  make({
    id: "sim-2026-policy-012",
    year: 2026,
    province: "北京",
    type: "zuzhiguanli",
    difficulty: "hard",
    title:
      "你所在单位准备联合街道、医院和养老服务机构，开展“医养结合进社区”专项服务周，重点解决老年人慢病管理、助餐和康复咨询问题。领导让你牵头组织，你怎么安排？"
  }),
  make({
    id: "sim-2026-policy-013",
    year: 2026,
    province: "广东",
    type: "yingjibian",
    difficulty: "hard",
    title:
      "一处政务大厅刚上线智能导办系统，上午高峰时段系统突然连续误判业务类别，导致大量群众反复取号、排队拥堵，现场还有人拍视频质疑“数字化添堵”。你在现场负责处置，怎么办？"
  }),
  make({
    id: "sim-2026-policy-014",
    year: 2026,
    province: "上海",
    type: "renjiguanxi",
    difficulty: "medium",
    title:
      "单位推进“高效办成一件事”改革，要求多个科室共享数据、压缩材料。合作科室一位同事认为共享后责任边界不清，迟迟不愿配合，你多次沟通效果不佳。你怎么办？"
  }),
  make({
    id: "sim-2026-policy-015",
    year: 2026,
    province: "浙江",
    type: "ziworenzhi",
    difficulty: "medium",
    title:
      "有人说，面对基层治理的新任务，年轻干部既要会用数字工具，更要会做群众工作，不能“只会线上、不懂线下”。请结合报考岗位谈谈你的理解。"
  }),
  make({
    id: "sim-2026-policy-016",
    year: 2026,
    province: "山东",
    type: "qingjingmoni",
    difficulty: "medium",
    title:
      "你在社区宣传育儿补贴和托育服务政策时，一位年轻家长说：“政策听着好，但申请流程太复杂，我工作忙，根本没空折腾。”请现场模拟你如何回应。"
  }),
  make({
    id: "sim-2026-policy-017",
    year: 2026,
    province: "四川",
    type: "zonghefenxi",
    difficulty: "medium",
    title:
      "当前一些地方推动城市更新，提出既要改善老旧小区功能，也要保留历史风貌和社区烟火气。你怎么看待城市更新中“更新速度”和“民生温度”的关系？"
  }),
  make({
    id: "sim-2026-policy-018",
    year: 2026,
    province: "湖北",
    type: "zuzhiguanli",
    difficulty: "medium",
    title:
      "为帮助高校毕业生就业创业，单位计划组织一场“政策直达校园”服务活动，涵盖岗位对接、见习政策、创业贷款和档案咨询。领导交给你负责，你如何组织？"
  }),
  make({
    id: "sim-2026-policy-019",
    year: 2026,
    province: "福建",
    type: "yingjibian",
    difficulty: "hard",
    title:
      "台风预警期间，沿海景区已发布临时关闭通知，但仍有部分游客因退订纠纷聚集投诉，网上还有自媒体称“管理混乱、只关门不服务”。如果你是值班负责人，如何处置？"
  }),
  make({
    id: "sim-2026-policy-020",
    year: 2026,
    province: "河南",
    type: "qingjingmoni",
    difficulty: "medium",
    title:
      "你在基层窗口推广“社保服务就近办”时，一位群众担心把业务下沉到银行网点后“政策解释不专业、出了问题没人管”。请现场模拟你的沟通回应。"
  })
];
