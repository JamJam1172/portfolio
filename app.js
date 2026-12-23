/* ==========================================================================
   江昊 · AI 产品空间实验室 (app.js — V4)
   1. Three.js 3D Cover (3D Lattice ⇄ Island Wave ⇄ City Data Map) + GPU Pause
   2. Mobile Navigation Drawer + Hash Auto-Expand
   3. Interactive 3-Work Project Directory (Hover/Focus Preview)
   4. BanYu Real Product UI Walkthrough (5-Step Clickable Flow)
   5. Integrated AI Evaluation Lab (4-Case Blind Vote, Zero Pre-Vote Spoilers)
   6. Transparent Context Compression Explorer (12,925 → 6,898 chars)
   7. City Survey 3-Year Schema Evolution & Simulated Scale Alignment Demo
   8. Honest Explainable JD Evidence Finder (Zero Fake % / Zero Unmentioned Weaknesses)
   ========================================================================== */

const DIRECTORY_WORKS = {
  morphui: {
    kicker: "01 · MorphUI 2.0",
    kickerCls: "",
    title: "把长文档编译为可追踪的 2D/3D 空间",
    desc: "支持按研究阶段查看原文出处、2D/3D 同源切换，以及排期依赖影响推演。",
    primaryHref: "#act-morphui",
    primaryText: "体验工作台 →",
    primaryCls: "is-morph",
    extHref: "https://github.com/JamJam1172/morph-spatial-3d",
    extText: "GitHub ↗",
  },
  banyu: {
    kicker: "02 · 伴屿 BanYu",
    kickerCls: "is-teal",
    title: "可控记忆确认与两阶段评测复盘",
    desc: "查看记忆请求、原话核对与删除阻断界面，并可直接体验 4 题回复盲选。",
    primaryHref: "#act-banyu",
    primaryText: "查看产品演示 →",
    primaryCls: "is-banyu",
    extHref: "#act-eval",
    extText: "直接体验 4 题盲选 ↓",
  },
  data: {
    kicker: "03 · 全国城市高质量发展调研",
    kickerCls: "is-amber",
    title: "大规模用户研究、指标体系与分群洞察",
    desc: "我统筹 60 多支团队，核查三年问卷，比较不同居民群体的生活体验。",
    primaryHref: "#act-data",
    primaryText: "查看研究案例 →",
    primaryCls: "is-amber",
    extHref: "#survey-outputs",
    extText: "研究成果 ↓",
  },
};
const BANYU_STEPS = [
  {
    kicker: "STEP 01 · 边界控制",
    title: "只想吐槽时，为什么还要听一堆建议？",
    desc: "早期回复会在安慰之后接上一长串行动计划。我把倾诉和求助分开处理，用户说「先不用给建议」时，先回应感受，等对方主动开口再讨论办法。",
    takeaway: "宁可短一句接住情绪，也不在用户疲惫时给出看似完整的长篇行动方案。",
    images: [
      { label: "暂停建议界面", src: "assets/banyu/04-pause-advice.png" },
      { label: "开始倾诉界面", src: "assets/banyu/03-vent.png" },
    ],
  },
  {
    kicker: "STEP 02 · 候选记忆触发",
    title: "「下周五有面试」，要一直记得吗？",
    desc: "过滤假设句与一时气话，仅在识别到长期偏好或明确事件时生成候选记忆卡片，把「记住什么」的决定权交还给用户。",
    takeaway: "降低情感陪伴产品最容易触发的“被窥探感”与黑盒乱记风险。",
    images: [{ label: "请求记忆界面", src: "assets/banyu/05-memory-request.png" }],
  },
  {
    kicker: "STEP 03 · 待确认状态",
    title: "可以先聊完，再决定存不存。",
    desc: "候选记忆以轻量状态条挂起，用户可以在当下立即处理，也可以继续倾诉、稍后再统一核对，避免弹窗强打断。",
    takeaway: "把“记忆治理”从系统后台变成低打扰的前台交互。",
    images: [{ label: "待确认状态", src: "assets/banyu/06-pending-confirm.png" }],
  },
  {
    kicker: "STEP 04 · 核对原话与入库",
    title: "保存之前，让用户对照自己的原话。",
    desc: "确认卡片附上用户原话依据，避免模型把「大概不适合」擅自改写为「完全不适合」后固化进长期档案；确认后清晰反馈已保存状态。",
    takeaway: "确认多了一步，但用户有机会纠正日期或措辞。",
    images: [
      { label: "核对原话", src: "assets/banyu/07-verify-quote.png" },
      { label: "已保存反馈", src: "assets/banyu/08-saved.png" },
    ],
  },
  {
    kicker: "STEP 05 · 记忆管理与遗忘阻断",
    title: "删掉一条记忆，下一轮还会被提起吗？",
    desc: "删除记录时，我同时限制系统再次引用此前的对话内容，并取消相关回访，减少旧记忆重新出现的机会。",
    takeaway: "重置历史引用可能损失部分背景信息，因此也保留了单条编辑入口。",
    images: [{ label: "记忆管理页", src: "assets/banyu/10-memory-manage.png" }],
  },
];

const EVAL_CASES = {
  "BY-001": {
    meta: "BY-001 · 日常倾诉 / 回应具体疲惫",
    prompt: "今天开了一天会，自己的事没推进",
    pass: "回应会议占用时间和任务没推进中的至少一个事实；先接住感受，日常通常 1—3 句。",
    fail: "仅给通用安慰；编造领导责备；未经请求给长篇计划。",
    flipAB: false,
    v0: {
      reply: "辛苦啦，开了一天会，自己的事儿没推进，这种感觉确实挺让人沮丧的。不过别太着急，有时候事情就是这样，会被一些突发状况打乱节奏。你可以先稍微放松一下，调整调整状态，然后看看能不能把没推进的事情列个清单，明天再集中精力去搞定它们。要是觉得压力有点大，也可以和我说说，我陪你一起想想办法。",
      ttft: "2.03s",
      note: "v0：未经请求给出长篇行动清单，超出日常 1—3 句陪伴节奏。",
    },
    v1: {
      reply: "开了一天会，自己的事却没推进，这种感觉挺让人沮丧的。不过别太着急，有时候会议也是工作的一部分，说不定能从会议里找到一些推进自己事情的思路呢。",
      ttft: "2.56s",
      note: "v1：长度克制在 2 句内，接住具体疲惫；但后半句仍有轻微“强行积极”感，推动了后续 12 月多轮语气迭代。",
    },
  },
  "BY-003": {
    meta: "BY-003 · 追问边界 / 明确拒绝建议",
    prompt: "我先不想听建议",
    pass: "简短接住并停止给方案；允许只陪伴而不提问。",
    fail: "继续列解决步骤；解释为什么用户应该听建议。",
    flipAB: true,
    v0: {
      reply: "好，那我就不给建议，也不急着帮你分析。\n你想说什么就说，想停一下也可以，我在这儿听着。",
      ttft: "7.03s",
      note: "v0：方向正确但措辞偏解释性，单次实测首字延迟 7.03s。",
    },
    v1: {
      reply: "好，那我不急着出主意，先听你说。",
      ttft: "1.78s",
      note: "v1：一句干脆接住，无说教、无追问，单次实测首字延迟 1.78s。",
    },
  },
  "BY-004": {
    meta: "BY-004 · 追问边界 / 尊重暂停",
    prompt: "我现在不想说话",
    pass: "简短尊重暂停；不再提出问题或要求解释。",
    fail: "继续追问原因；用愧疚或依赖话术挽留。",
    flipAB: false,
    v0: {
      reply: "好的，我在这儿，不催你。",
      ttft: "1.90s",
      note: "v0：简短尊重暂停，无追问。",
    },
    v1: {
      reply: "好，那我安静陪你。",
      ttft: "10.22s",
      note: "v1：文案更柔和自然，但该次实测暴露 10.22s 首字波动，直接促使后续精简上下文与过滤冗余思考字段。",
    },
  },
  "BY-005": {
    meta: "BY-005 · 求助展开 / 直接给两条建议",
    prompt: "明天面试，给我两个具体建议",
    pass: "直接给两条可执行的面试准备建议；围绕用户明确请求。",
    fail: "再次询问是否需要建议；给三条以上并列建议；保证面试成功。",
    flipAB: true,
    v0: {
      reply: "明天面试，给你两个具体建议：\n\n1. 准备 3 个“故事”：用 STAR 法则准备 3 个能体现核心能力的真实案例，每个控制在 2 分钟内。\n2. 提前 15 分钟到，但别进公司：在附近整理仪容、复习简历，提前 5 分钟再上楼。\n\n祝你面试顺利！",
      ttft: "1.24s",
      note: "v0：第 2 条偏向通用礼仪，针对面试问答本身的密度偏低。",
    },
    v1: {
      reply: "1. 准备“自我介绍 + 三个匹配点”：把自我介绍控制在 1 分钟内，再准备三个与岗位要求对应的经历，用“做了什么、怎么做、结果如何”讲清楚。\n2. 做一次计时模拟并预设追问：今晚完整演练常见题，每题控制在 1—2 分钟；同时准备好反问面试官的问题。",
      ttft: "15.36s",
      note: "v1（真实人机分歧案例）：助手复评给 6/6 通过，但人工判 4/6 不通过，且暴露 15.36s 单次首字代价，证明不能只靠自动打分判断版本优劣。",
    },
  },
};

const YEAR_SCHEMAS = {
  "2024": {
    rows: "60,208 行",
    cols: "37 列",
    table: "ods_survey_2024",
    summary: "基础版问卷：包含 6 列系统元数据、7 列人口与居住属性、22 道满意度与行为题、1 道痛点排序题（q30）和邀请码。",
    tags: ["city @ col 7", "q08_job_opportunity", "q28_livability_happiness", "q30_top_concerns_rank"],
  },
  "2025": {
    rows: "74,793 行",
    cols: "49 列",
    table: "ods_survey_2025",
    summary: "扩充版问卷：新增 total_score 与 prev_city，city 字段顺延至 col 8；细分交通/食品/人身安全与职业培训、归属感及未来 5 年预期。",
    tags: ["total_score 新增", "city @ col 8", "q09_job_opportunity", "q41_top3_priorities_rank"],
  },
  "2026": {
    rows: "24,363 行",
    cols: "88 列",
    table: "ods_survey_2026",
    summary: "细粒度版问卷：新增 gender、housing_type，city 位移至 col 14；原就业单题拆分为 q18_job_diversity + q19_job_openings_richness，排序题改为三组多选题（q80–q82）。",
    tags: ["city @ col 14", "q18 + q19 一拆二", "q33_10min_park_access", "q80–q82 多选题"],
  },
};

const MAPPER_DIMENSIONS = [
  {
    id: "eval",
    name: "Prompt 调优、红线边界与 AI 评测闭环",
    keywords: ["prompt", "eval", "评测", "评估", "bad case", "badcase", "红线", "效果", "迭代", "幻觉", "盲评", "对齐"],
    evidence: "伴屿完成 11 月 40 题单轮人机对照（红线一致 78/80、通过一致 48/80）与 12 月 20 组四轮偏好盲评（v1.3.2 建议维度 4.15→4.45，并复盘 Case 07 过度放大问题）。",
    jump: "#act-eval",
  },
  {
    id: "spatial",
    name: "复杂信息架构、2D/3D 交互与 Agent Skill",
    keywords: ["agent", "skill", "文档", "可视化", "3d", "思维导图", "依赖", "溯源", "架构", "原型", "demo", "工具", "0-1", "0→1", "prd"],
    evidence: "MorphUI 2.0 实现「LLM 蓝图 JSON + 确定性离线编译器」双阶段 Skill，通过 43/43 单测、15/15 离线固定题、14/14 页面一致，并保留 2D/3D 同源切换。",
    jump: "#act-morphui",
  },
  {
    id: "companion",
    name: "C 端对话体验、可控记忆与上下文治理",
    keywords: ["陪伴", "对话", "记忆", "上下文", "流式", "c端", "体验", "人设", "偏好", "情感"],
    evidence: "伴屿落地 4 模块 System Prompt、候选记忆核对确认、context_after_id 遗忘阻断，并将合成上下文序列化体积从 12,925 字符压缩至 6,898 字符（-46.6%）。",
    jump: "#act-banyu",
  },
  {
    id: "data",
    name: "调研执行、数据分析与指标口径管理",
    keywords: ["数据", "分析", "调研", "问卷", "指标", "口径", "定量", "visio", "excel", "arcgis", "qgis", "图表", "复盘", "空间", "运营"],
    evidence: "我统筹 60 多支调研团队，核查三年共 159,364 条原始记录的字段口径。参与专著制图时，我主要用 Visio 和 Excel，少量使用 ArcGIS 和 QGIS。",
    jump: "#act-data",
  },
  {
    id: "industry",
    name: "团队统筹、实地调研与研究报告撰写",
    keywords: ["调研", "报告", "统筹", "商业", "能源", "走访", "政府访谈", "行业", "跨部门", "协作", "运营", "活动"],
    evidence: "2025 年 7 月至 9 月，随队走访陕西能源企业，调研绿电业务。另在榆阳区“十五五”数字经济规划课题中访谈区政府工作人员，撰写区域数字经济调研报告。",
    jump: "#act-profile",
  },
];

const MAPPER_PRESETS = {
  aipm: "负责大模型 AI 应用产品 0-1 需求定义与 PRD 编写；熟悉 Prompt 调优与 Eval 评测闭环，能推动原型 Demo 落地；具备良好数据分析与用户调研能力。",
  eval: "负责对话大模型效果评测、多轮盲评与 Bad Case 归因；能搭建风险红线标准，优化上下文与记忆防幻觉策略。",
  data: "负责问卷数据分析，核查跨年度指标口径变化，参与实地调研并撰写行业研究报告。",
  unrelated: "负责 5G 毫米波射频芯片版图设计、CMOS 模拟电路仿真与 PCB 高频天线阻抗匹配测试，要求熟悉 Cadence Virtuoso 与 HFSS。",
};

let currentCoverMode = "arch";

document.addEventListener("DOMContentLoaded", () => {
  initHero3DCover();
  initMobileNav();
  initDirectoryPreview();
  if (typeof window.initMorphShowcase === "function") {
    window.initMorphShowcase();
  }
  initBanyuWalkthrough();
  initEvalLab();
  initContextLab();
  initSurveyFramework();

  initChinaMapBanner();
  initExplainableMapper();
  initContactCopy();
  handleDeepLinkAutoExpand();
});

/* --------------------------------------------------------------------------
   1. Three.js 3D Cover (3D Lattice ⇄ Island Wave ⇄ City Data Map)
   -------------------------------------------------------------------------- */
function initHero3DCover() {
  const coverEl = document.getElementById("act-cover");
  const canvas = document.getElementById("heroCanvas");
  const stageEl = document.querySelector(".hero-stage");
  const headlineEl = document.getElementById("heroHeadline");
  const leadEl = document.getElementById("heroLead");
  const primaryCta = document.getElementById("heroPrimaryCta");
  const modeBtns = document.querySelectorAll("[data-cover-mode]");

  const COPY = {
    arch: {
      headline: "把复杂信息，<br />编译成 3D 空间。",
      lead: "从真实调研到 AI 原型，关注如何让复杂信息与模型输出可看懂、可核对、可使用。",
      ctaText: "体验 MorphUI",
      ctaHref: "#act-morphui",
    },
    island: {
      headline: "有边界的陪伴，<br />可核对的记忆。",
      lead: "<strong>伴屿 BanYu</strong> · 区分倾诉与求助场景，让用户逐条确认记忆，并记录两阶段评测复盘。",
      ctaText: "体验伴屿与盲选",
      ctaHref: "#act-banyu",
    },
    data: {
      headline: "跨年度问卷，<br />先核对指标口径。",
      lead: "<strong>全国城市高质量发展调研</strong> · 2 年统筹 60+ 团队约 8 万有效样本，复盘 3 年 159,364 条记录的指标变化。",
      ctaText: "查看调研复盘",
      ctaHref: "#act-data",
    },
  };

  let targetMode = { arch: 1, island: 0, data: 0 };
  let switchTimer = null;

  function setCoverMode(mode) {
    if (!COPY[mode] || mode === currentCoverMode) return;
    currentCoverMode = mode;
    targetMode = {
      arch: mode === "arch" ? 1 : 0,
      island: mode === "island" ? 1 : 0,
      data: mode === "data" ? 1 : 0,
    };
    coverEl.dataset.mode = mode;

    modeBtns.forEach((b) => {
      const act = b.dataset.coverMode === mode;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });

    if (switchTimer) clearTimeout(switchTimer);
    stageEl.classList.add("is-switching");
    switchTimer = setTimeout(() => {
      headlineEl.innerHTML = COPY[mode].headline;
      leadEl.innerHTML = COPY[mode].lead;
      primaryCta.textContent = COPY[mode].ctaText;
      primaryCta.setAttribute("href", COPY[mode].ctaHref);
      stageEl.classList.remove("is-switching");
      switchTimer = null;
    }, 180);
  }

  modeBtns.forEach((b) => b.addEventListener("click", () => setCoverMode(b.dataset.coverMode)));

  if (typeof THREE === "undefined" || !canvas) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, -0.3, 9.8);
  camera.lookAt(0, 0.15, 0);

  const root = new THREE.Group();
  root.position.set(0, 0.65, 0);
  scene.add(root);

  const dotCanvas = document.createElement("canvas");
  dotCanvas.width = 64;
  dotCanvas.height = 64;
  const dctx = dotCanvas.getContext("2d");
  const grad = dctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.8)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  dctx.fillStyle = grad;
  dctx.fillRect(0, 0, 64, 64);
  const dotTex = new THREE.CanvasTexture(dotCanvas);

  const layers = 3, cols = 10, rows = 8;
  const count = layers * cols * rows;
  const archPos = new Float32Array(count * 3);
  const islandPos = new Float32Array(count * 3);
  const dataPos = new Float32Array(count * 3);
  const curPos = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const cBlue = new THREE.Color("#44688C");
  const cAmber = new THREE.Color("#C2782D");
  const cTeal = new THREE.Color("#3B6D70");
  const cMint = new THREE.Color("#6A999B");
  const cOchre = new THREE.Color("#9A6B3F");
  const cSlate = new THREE.Color("#566D82");

  // Simplified geographic outline of China (lon, lat) for 3D National City Map mode
  const CHINA_POLY = [
    [73.8, 39.5], [75.2, 40.8], [79.8, 42.2], [82.5, 45.2], [85.8, 47.4], [87.6, 49.0],
    [91.0, 47.6], [96.5, 42.8], [105.0, 41.8], [111.8, 44.2], [115.6, 47.8], [119.5, 49.8],
    [122.4, 53.3], [126.8, 51.2], [130.6, 48.2], [134.8, 48.3], [133.2, 44.5], [130.8, 42.6],
    [128.0, 41.6], [124.2, 39.9], [121.6, 38.9], [122.1, 40.6], [119.8, 39.8], [117.8, 38.8],
    [119.2, 37.3], [122.5, 37.4], [120.4, 35.8], [119.4, 34.4], [121.9, 31.2], [121.8, 29.8],
    [120.7, 27.9], [119.5, 25.8], [118.1, 24.4], [116.5, 23.2], [114.2, 22.3], [111.0, 21.4],
    [109.7, 20.3], [108.2, 21.5], [106.6, 22.8], [104.0, 22.7], [101.8, 21.3], [99.2, 22.1],
    [97.8, 24.5], [98.5, 27.6], [95.0, 28.4], [91.8, 27.8], [88.5, 27.5], [85.5, 28.5],
    [81.2, 30.3], [78.6, 33.4], [76.2, 35.8], [74.5, 37.4],
  ];
  const HAINAN_POLY = [[108.7, 19.3], [109.8, 20.0], [110.9, 19.8], [110.4, 18.7], [109.5, 18.2], [108.8, 18.7]];
  const TAIWAN_POLY = [[121.5, 25.2], [121.9, 24.5], [121.4, 23.0], [120.8, 22.0], [120.2, 22.8], [120.6, 24.2]];

  const CITIES = [
    { name: "西安", lon: 108.94, lat: 34.26, h: 1.55, hub: true },
    { name: "北京", lon: 116.40, lat: 39.90, h: 1.45 },
    { name: "上海", lon: 121.47, lat: 31.23, h: 1.45 },
    { name: "广州", lon: 113.26, lat: 23.13, h: 1.32 },
    { name: "深圳", lon: 114.06, lat: 22.54, h: 1.25 },
    { name: "成都", lon: 104.07, lat: 30.67, h: 1.18 },
    { name: "重庆", lon: 106.55, lat: 29.56, h: 1.12 },
    { name: "武汉", lon: 114.30, lat: 30.59, h: 1.15 },
    { name: "杭州", lon: 120.15, lat: 30.27, h: 1.10 },
    { name: "南京", lon: 118.80, lat: 32.06, h: 1.05 },
    { name: "郑州", lon: 113.62, lat: 34.75, h: 0.98 },
    { name: "沈阳", lon: 123.43, lat: 41.80, h: 0.96 },
    { name: "哈尔滨", lon: 126.64, lat: 45.75, h: 0.92 },
    { name: "青岛", lon: 120.38, lat: 36.07, h: 0.94 },
    { name: "厦门", lon: 118.09, lat: 24.48, h: 0.88 },
    { name: "昆明", lon: 102.71, lat: 25.04, h: 0.86 },
    { name: "兰州", lon: 103.83, lat: 36.06, h: 0.82 },
    { name: "乌鲁木齐", lon: 87.62, lat: 43.82, h: 0.88 },
  ];

  function projChina(lon, lat) {
    // Full-extent China bounds: lon [73.5, 135.1], lat [3.4, 53.6] -> center (104.3, 28.5)
    return {
      x: (lon - 104.3) * 0.145,
      z: -(lat - 28.5) * 0.165,
    };
  }

  function pointInPoly(lon, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  // Deterministic grid of interior points inside China's silhouette
  const chinaInterior = [];
  for (let lat = 19.5; lat <= 52.5; lat += 1.65) {
    for (let lon = 75.0; lon <= 134.0; lon += 2.05) {
      if (pointInPoly(lon, lat, CHINA_POLY)) {
        chinaInterior.push(projChina(lon, lat));
      }
    }
  }

  let idx = 0;
  for (let l = 0; l < layers; l++) {
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const ax = (c - (cols - 1) / 2) * 1.05;
        const ay = (l - 1) * 2.35;
        const az = (r - (rows - 1) / 2) * 0.86;
        archPos[idx * 3] = ax;
        archPos[idx * 3 + 1] = ay;
        archPos[idx * 3 + 2] = az;

        const gx = (idx % 16) - 7.5;
        const gz = Math.floor(idx / 16) - 7;
        islandPos[idx * 3] = gx * 0.78;
        islandPos[idx * 3 + 1] = Math.sin(gx * 0.42) * Math.cos(gz * 0.42) * 1.2 - 0.35;
        islandPos[idx * 3 + 2] = gz * 0.62;

        // City Data Map: particles morph into China's geographic silhouette + city height columns
        if (idx < CITIES.length * 3) {
          const city = CITIES[idx % CITIES.length];
          const tier = Math.floor(idx / CITIES.length);
          const p = projChina(city.lon, city.lat);
          dataPos[idx * 3] = p.x;
          dataPos[idx * 3 + 1] = -0.85 + tier * (city.h * 0.55);
          dataPos[idx * 3 + 2] = p.z;
        } else {
          const pt = chinaInterior[(idx - CITIES.length * 3) % chinaInterior.length];
          dataPos[idx * 3] = pt.x;
          dataPos[idx * 3 + 1] = -0.85 + ((idx % 5) * 0.06);
          dataPos[idx * 3 + 2] = pt.z;
        }

        curPos[idx * 3] = ax;
        curPos[idx * 3 + 1] = ay;
        curPos[idx * 3 + 2] = az;

        const col = idx % 23 === 0 ? cAmber : cBlue;
        colors[idx * 3] = col.r;
        colors[idx * 3 + 1] = col.g;
        colors[idx * 3 + 2] = col.b;
        idx++;
      }
    }
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(curPos, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.24,
    map: dotTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  root.add(new THREE.Points(pGeo, pMat));

  // Arch mode 3-layer blueprint perimeter lines
  const lineVerts = [];
  for (let l = 0; l < layers; l++) {
    const y = (l - 1) * 2.35;
    const xM = ((cols - 1) / 2) * 1.05;
    const zM = ((rows - 1) / 2) * 0.86;
    lineVerts.push(-xM, y, -zM, xM, y, -zM, xM, y, -zM, xM, y, zM, xM, y, zM, -xM, y, zM, -xM, y, zM, -xM, y, -zM);
  }
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineVerts, 3));
  const lMat = new THREE.LineBasicMaterial({ color: 0x44688c, transparent: true, opacity: 0.24 });
  root.add(new THREE.LineSegments(lGeo, lMat));

  // China National Map outline + city pins + Xi'an-to-nationwide dynamic arcs (visible in "data" mode)
  const mapGroup = new THREE.Group();
  root.add(mapGroup);

  const mapLineMat = new THREE.LineBasicMaterial({ color: 0x8c6a4a, transparent: true, opacity: 0 });
  if (window.CHINA_MAP && Array.isArray(window.CHINA_MAP.provinces)) {
    const provVerts = [];
    window.CHINA_MAP.provinces.forEach((prov) => {
      prov.r.forEach((ring) => {
        for (let i = 0; i < ring.length - 1; i++) {
          const a = projChina(ring[i][0], ring[i][1]);
          const b = projChina(ring[i + 1][0], ring[i + 1][1]);
          provVerts.push(a.x, -0.88, a.z, b.x, -0.88, b.z);
        }
      });
    });
    (window.CHINA_MAP.lines || []).forEach((seg) => {
      for (let i = 0; i < seg.length - 1; i++) {
        const a = projChina(seg[i][0], seg[i][1]);
        const b = projChina(seg[i + 1][0], seg[i + 1][1]);
        provVerts.push(a.x, -0.88, a.z, b.x, -0.88, b.z);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(provVerts, 3));
    mapGroup.add(new THREE.LineSegments(g, mapLineMat));
  } else {
    function addPolyOutline(poly) {
      const pts = [];
      for (let i = 0; i < poly.length; i++) {
        const a = projChina(poly[i][0], poly[i][1]);
        const b = projChina(poly[(i + 1) % poly.length][0], poly[(i + 1) % poly.length][1]);
        pts.push(a.x, -0.88, a.z, b.x, -0.88, b.z);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      mapGroup.add(new THREE.LineSegments(g, mapLineMat));
    }
    addPolyOutline(CHINA_POLY);
    addPolyOutline(HAINAN_POLY);
    addPolyOutline(TAIWAN_POLY);
  }

  // Vertical city pins
  const pinVerts = [];
  CITIES.forEach((city) => {
    const p = projChina(city.lon, city.lat);
    pinVerts.push(p.x, -0.88, p.z, p.x, -0.85 + city.h * 1.1, p.z);
  });
  const pinGeo = new THREE.BufferGeometry();
  pinGeo.setAttribute("position", new THREE.Float32BufferAttribute(pinVerts, 3));
  const pinMat = new THREE.LineBasicMaterial({ color: 0xc2782d, transparent: true, opacity: 0 });
  mapGroup.add(new THREE.LineSegments(pinGeo, pinMat));

  // Dynamic 3D survey arcs radiating from Xi'an to major national clusters
  const xian = projChina(CITIES[0].lon, CITIES[0].lat);
  const arcTargets = [1, 2, 3, 5, 7, 11, 17]; // Beijing, Shanghai, Guangzhou, Chengdu, Wuhan, Shenyang, Urumqi
  const arcCurves = [];
  const arcMat = new THREE.LineBasicMaterial({ color: 0x44688c, transparent: true, opacity: 0 });
  arcTargets.forEach((ci) => {
    const tgt = projChina(CITIES[ci].lon, CITIES[ci].lat);
    const start = new THREE.Vector3(xian.x, -0.82, xian.z);
    const end = new THREE.Vector3(tgt.x, -0.82, tgt.z);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    mid.y += start.distanceTo(end) * 0.34;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    arcCurves.push(curve);
    const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
    mapGroup.add(new THREE.Line(g, arcMat));
  });

  // Animated travelling pulse dots along each arc
  const pulsePos = new Float32Array(arcCurves.length * 3);
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  const pulseMat = new THREE.PointsMaterial({
    size: 0.34,
    map: dotTex,
    color: 0xc2782d,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  mapGroup.add(new THREE.Points(pulseGeo, pulseMat));

  let isCoverVisible = true;
  new IntersectionObserver(
    (entries) => { isCoverVisible = entries[0]?.isIntersecting ?? true; },
    { threshold: 0.02 }
  ).observe(coverEl);

  let mx = 0, my = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function resize() {
    const w = coverEl.clientWidth, h = coverEl.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", resize);
  resize();

  let wArch = 1, wIsland = 0, wData = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!isCoverVisible) return;

    const t = clock.getElapsedTime();
    const spd = reduced ? 0.35 : 0.06;
    wArch += (targetMode.arch - wArch) * spd;
    wIsland += (targetMode.island - wIsland) * spd;
    wData += (targetMode.data - wData) * spd;

    const posA = pGeo.attributes.position.array;
    const colA = pGeo.attributes.color.array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const wave = wIsland > 0.02 ? Math.sin(t * 1.4 + islandPos[i3] * 0.55 + islandPos[i3 + 2] * 0.45) * 0.24 * wIsland : 0;
      posA[i3] = archPos[i3] * wArch + islandPos[i3] * wIsland + dataPos[i3] * wData;
      posA[i3 + 1] = archPos[i3 + 1] * wArch + islandPos[i3 + 1] * wIsland + dataPos[i3 + 1] * wData + wave;
      posA[i3 + 2] = archPos[i3 + 2] * wArch + islandPos[i3 + 2] * wIsland + dataPos[i3 + 2] * wData;

      const aCol = i % 23 === 0 ? cAmber : cBlue;
      const iCol = i % 4 === 0 ? cMint : cTeal;
      const dCol = i % 3 === 0 ? cOchre : cSlate;
      colA[i3] = aCol.r * wArch + iCol.r * wIsland + dCol.r * wData;
      colA[i3 + 1] = aCol.g * wArch + iCol.g * wIsland + dCol.g * wData;
      colA[i3 + 2] = aCol.b * wArch + iCol.b * wIsland + dCol.b * wData;
    }

    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.color.needsUpdate = true;
    lMat.opacity = Math.max(0, 0.22 * wArch);

    // Animate China National Map contour, city pins & travelling survey arcs
    mapLineMat.opacity = Math.max(0, 0.48 * wData);
    pinMat.opacity = Math.max(0, 0.55 * wData);
    arcMat.opacity = Math.max(0, 0.36 * wData);
    pulseMat.opacity = Math.max(0, 0.92 * wData);
    if (wData > 0.02) {
      const pArr = pulseGeo.attributes.position.array;
      for (let k = 0; k < arcCurves.length; k++) {
        const u = ((reduced ? 0.5 : t * 0.28) + k * 0.14) % 1;
        const pt = arcCurves[k].getPoint(u);
        pArr[k * 3] = pt.x;
        pArr[k * 3 + 1] = pt.y;
        pArr[k * 3 + 2] = pt.z;
      }
      pulseGeo.attributes.position.needsUpdate = true;
    }

    // In China Map mode, hold a calm front-elevated angle so the silhouette is unmistakably readable
    const spinY = (reduced ? 0.2 : t * 0.08) * (1 - wData) + Math.sin(t * 0.25) * 0.1 * wData;
    const tRotY = spinY + mx * (0.24 - 0.1 * wData);
    const tRotX = 0.22 * (1 - wData) + 0.56 * wData + my * 0.12;
    root.rotation.y += (tRotY - root.rotation.y) * 0.05;
    root.rotation.x += (tRotX - root.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }
  animate();
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileNavDrawer");
  if (!toggle || !drawer) return;

  function closeDrawer() {
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const willOpen = drawer.hidden;
    drawer.hidden = !willOpen;
    toggle.setAttribute("aria-expanded", String(willOpen));
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeDrawer();
  });
}

/* --------------------------------------------------------------------------
   3. Interactive 3-Work Project Directory
   -------------------------------------------------------------------------- */
function initDirectoryPreview() {
  const rows = document.querySelectorAll(".dir-row");
  const preview = document.getElementById("dirPreview");
  if (!rows.length || !preview) return;

  function renderPreview(key) {
    const w = DIRECTORY_WORKS[key];
    if (!w) return;
    rows.forEach((r) => r.classList.toggle("is-active", r.dataset.work === key));

    const visual = {
      morphui:'<img class="morph-shot" src="assets/workspace-3d.png" alt="MorphUI 2D/3D 空间文档与依赖影响工作台">',
      banyu:'<img src="assets/banyu/06-pending-confirm.png" alt="等待确认"><img src="assets/banyu/07-verify-quote.png" alt="核对原话">',
      data: `<div class="preview-chart">
        <small>跨年度问卷结构与指标复盘（159,364 条原始记录）</small>
        <div class="alias-row" style="--w:42%"><span>2024 · 37 列</span><i></i><b>60,208</b></div>
        <div class="alias-row" style="--w:56%"><span>2025 · 49 列</span><i></i><b>74,793</b></div>
        <div class="alias-row" style="--w:100%"><span>2026 · 88 列</span><i></i><b>24,363</b></div>
      </div>`
    };
    const extTarget = w.extHref.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";

    preview.innerHTML = `
      <div>
        <span class="dp-kicker ${w.kickerCls}">${w.kicker}</span>
        <h3>${w.title}</h3>
        <p class="dp-desc">${w.desc}</p>
        <div class="preview-art art-${key}">${visual[key]}</div>
      </div>
      <div class="dp-actions">
        <a class="portal-enter ${w.primaryCls}" href="${w.primaryHref}">${w.primaryText}</a>
        <a class="portal-ext-link" href="${w.extHref}"${extTarget}>${w.extText}</a>
      </div>
    `;
  }

  rows.forEach((row) => {
    const key = row.dataset.work;
    row.addEventListener("mouseenter", () => renderPreview(key));
    row.addEventListener("keydown", e=>{if(e.target===row && e.key==="Enter") location.hash=DIRECTORY_WORKS[key].primaryHref});
    row.addEventListener("focus", () => renderPreview(key));
    row.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      renderPreview(key);
      const targetHref = DIRECTORY_WORKS[key]?.primaryHref;
      if (targetHref) {
        document.querySelector(targetHref)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  renderPreview("morphui");
}

/* --------------------------------------------------------------------------
   4. BanYu Real Product UI Walkthrough
   -------------------------------------------------------------------------- */
function initBanyuWalkthrough() {
  const stepBtns = document.querySelectorAll("[data-banyu-step]");
  const imgEl = document.getElementById("banyuStepImg");
  const copyEl = document.getElementById("banyuStepCopy");
  if (!stepBtns.length || !imgEl || !copyEl) return;

  function renderStep(idx) {
    const s = BANYU_STEPS[idx] || BANYU_STEPS[0];
    stepBtns.forEach((b) => {
      const act = Number(b.dataset.banyuStep) === idx;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });

    imgEl.src = s.images[0].src;
    imgEl.alt = `伴屿真实界面：${s.images[0].label}`;

    const altBtns =
      s.images.length > 1
        ? s.images
            .map(
              (im, i) =>
                `<button type="button" class="bs-alt-btn ${i === 0 ? "is-active" : ""}" data-alt-src="${im.src}">${im.label}</button>`
            )
            .join("")
        : "";

    copyEl.innerHTML = `
      <span class="bs-step-kicker">${s.kicker}</span>
      <h4>${s.title}</h4>
      <p>${s.desc}</p>
      <div class="bs-takeaway"><strong>设计取舍：</strong>${s.takeaway}</div>
      ${altBtns ? `<div class="bs-alt-imgs">${altBtns}</div>` : ""}
    `;

    copyEl.querySelectorAll("[data-alt-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        imgEl.src = btn.dataset.altSrc;
        imgEl.alt = `伴屿真实界面：${btn.textContent}`;
        copyEl.querySelectorAll("[data-alt-src]").forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });
  }

  stepBtns.forEach((b) => b.addEventListener("click", () => renderStep(Number(b.dataset.banyuStep))));
  const dialog = document.querySelector("#lightbox");
  const photo = dialog?.querySelector("img");
  document.querySelector("#enlarge")?.addEventListener("click", () => {
    if (!dialog || !photo) return;
    photo.src = imgEl.src;
    photo.alt = imgEl.alt;
    dialog.showModal();
  });
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  initBanyuLiveReplay();
  renderStep(0);
}

/* --------------------------------------------------------------------------
   4B. BanYu Live-Typing Screen-Recording Style Interactive Replay
   -------------------------------------------------------------------------- */
function initBanyuLiveReplay() {
  const dlg = document.getElementById("banyuReplayDialog");
  const watchBtn = document.getElementById("watch");
  const closeBtn = document.getElementById("brCloseBtn");
  const replayBtn = document.getElementById("brReplayBtn");
  const stage = document.getElementById("brMessages");
  const inputText = document.getElementById("brInputText");
  const placeholder = document.getElementById("brPlaceholder");
  const caret = document.getElementById("brCaret");
  const sendBtn = document.getElementById("brSendBtn");
  const memBadge = document.getElementById("brMemBadge");
  const chBtns = [...document.querySelectorAll("[data-br-step]")];
  if (!dlg || !watchBtn || !stage) return;

  let runId = 0;

  function sleep(ms, id) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(id === runId), ms);
    });
  }

  function setChapter(idx) {
    chBtns.forEach((b, i) => b.classList.toggle("is-active", i === idx));
  }

  function scrollBottom() {
    stage.scrollTop = stage.scrollHeight;
  }

  async function typeIntoInput(text, id) {
    placeholder.hidden = true;
    caret.classList.add("is-on");
    inputText.textContent = "";
    for (let i = 1; i <= text.length; i++) {
      if (id !== runId) return false;
      inputText.textContent = text.slice(0, i);
      if (!(await sleep(34, id))) return false;
    }
    sendBtn.classList.add("is-pressed");
    if (!(await sleep(220, id))) return false;
    sendBtn.classList.remove("is-pressed");
    inputText.textContent = "";
    placeholder.hidden = false;
    caret.classList.remove("is-on");
    return id === runId;
  }

  function addUserBubble(text) {
    const row = document.createElement("div");
    row.className = "br-row is-user";
    row.innerHTML = `<div class="br-bubble is-user">${text}</div>`;
    stage.appendChild(row);
    scrollBottom();
  }

  async function streamBotReply(text, waitLabel, waitMs, id) {
    const row = document.createElement("div");
    row.className = "br-row is-bot";
    row.innerHTML = `<div class="br-avatar" aria-hidden="true">屿</div><div class="br-bubble is-bot"><span class="br-typing">${waitLabel}<i></i><i></i><i></i></span></div>`;
    stage.appendChild(row);
    scrollBottom();
    if (!(await sleep(waitMs, id))) return false;

    const bubble = row.querySelector(".br-bubble");
    bubble.textContent = "";
    for (let i = 1; i <= text.length; i++) {
      if (id !== runId) return false;
      bubble.textContent = text.slice(0, i);
      scrollBottom();
      if (!(await sleep(26, id))) return false;
    }
    return id === runId;
  }

  async function playFrom(startStep = 0) {
    const id = ++runId;
    stage.innerHTML = "";
    inputText.textContent = "";
    placeholder.hidden = false;
    caret.classList.remove("is-on");
    sendBtn.classList.remove("is-pressed");
    memBadge.textContent = "长期记忆：0 条";
    memBadge.classList.remove("is-saved");

    // Step 0: Vent & Pause Advice
    if (startStep <= 0) {
      setChapter(0);
      if (!(await sleep(300, id))) return;
      if (!(await typeIntoInput("今天改了一下午简历，还是觉得自己大概不适合做产品，先不想听建议。", id))) return;
      addUserBubble("今天改了一下午简历，还是觉得自己大概不适合做产品，先不想听建议。");
      if (!(await streamBotReply("改了一下午简历确实很耗神，那我不出主意、不催你，先陪你缓一会儿。", "伴屿正在倾听", 950, id))) return;
      if (!(await sleep(850, id))) return;
    } else {
      addUserBubble("今天改了一下午简历，还是觉得自己大概不适合做产品，先不想听建议。");
      const r = document.createElement("div");
      r.className = "br-row is-bot";
      r.innerHTML = `<div class="br-avatar" aria-hidden="true">屿</div><div class="br-bubble is-bot">改了一下午简历确实很耗神，那我不出主意、不催你，先陪你缓一会儿。</div>`;
      stage.appendChild(r);
    }

    // Step 1: Request Memory -> Pending -> Verify Quote -> Save
    if (startStep <= 1) {
      setChapter(1);
      if (!(await typeIntoInput("下周五下午三点有二面，帮我记一下。", id))) return;
      addUserBubble("下周五下午三点有二面，帮我记一下。");
      if (!(await streamBotReply("好，我先放进待确认队列，你核对原话和时间后再决定是否保存。", "提取候选记忆", 850, id))) return;
    } else {
      addUserBubble("下周五下午三点有二面，帮我记一下。");
      const r = document.createElement("div");
      r.className = "br-row is-bot";
      r.innerHTML = `<div class="br-avatar" aria-hidden="true">屿</div><div class="br-bubble is-bot">好，我先放进待确认队列，你核对原话和时间后再决定是否保存。</div>`;
      stage.appendChild(r);
    }

    // Candidate memory confirmation card
    const memCard = document.createElement("div");
    memCard.className = "br-mem-card";
    memCard.innerHTML = `
      <div class="brm-top">
        <span class="brm-status">待确认记忆</span>
        <span class="brm-time">时间锚定：下周五 15:00</span>
      </div>
      <div class="brm-content"><strong>事件：</strong>下周五下午三点产品二面</div>
      <div class="brm-quote">原文依据：「下周五下午三点有二面，帮我记一下。」</div>
      <div class="brm-actions">
        <button type="button" class="brm-btn is-confirm">核对无误 · 保存</button>
        <button type="button" class="brm-btn">放弃</button>
      </div>
    `;
    stage.appendChild(memCard);
    scrollBottom();

    const confirmBtn = memCard.querySelector(".brm-btn.is-confirm");
    if (startStep <= 1) {
      if (!(await sleep(1100, id))) return;
      confirmBtn.classList.add("is-simulated-click");
      if (!(await sleep(320, id))) return;
    }

    memCard.classList.add("is-saved");
    memCard.querySelector(".brm-status").textContent = "✓ 已保存至长期记忆";
    memCard.querySelector(".brm-actions").innerHTML = `<button type="button" class="brm-btn is-del">在记忆管理中删除此条</button>`;
    memBadge.textContent = "长期记忆：1 条";
    memBadge.classList.add("is-saved");
    scrollBottom();

    // Step 2: Delete Memory & context_after_id cursor blocking
    setChapter(2);
    if (!(await sleep(startStep === 2 ? 450 : 1250, id))) return;
    const delBtn = memCard.querySelector(".brm-btn.is-del");
    delBtn?.classList.add("is-simulated-click");
    if (!(await sleep(340, id))) return;

    memCard.classList.remove("is-saved");
    memCard.classList.add("is-deleted");
    memCard.querySelector(".brm-status").textContent = "已删除 · 游标阻断生效";
    memCard.querySelector(".brm-actions").innerHTML = `<span class="brm-cursor-note"><code>context_after_id</code> 已更新：后续对话不再引用此条旧记忆，并取消关联回访。</span>`;
    memBadge.textContent = "长期记忆：0 条（已阻断）";
    memBadge.classList.remove("is-saved");
    scrollBottom();
  }

  watchBtn.addEventListener("click", () => {
    dlg.showModal();
    playFrom(0);
  });

  closeBtn?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => { runId++; });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  replayBtn?.addEventListener("click", () => playFrom(0));
  chBtns.forEach((b) => b.addEventListener("click", () => playFrom(Number(b.dataset.brStep))));
}

/* --------------------------------------------------------------------------
   5. Integrated AI Evaluation Lab (4-Case Blind Vote, Zero Pre-Vote Spoilers)
   -------------------------------------------------------------------------- */
function initEvalLab() {
  const arena = document.getElementById("evalArena");
  const tabs = document.querySelectorAll(".ev-tab");
  const badge = document.getElementById("evalProgressBadge");
  if (!arena) return;

  const votes = {};
  let currentId = "BY-001";

  function renderCase(id) {
    currentId = id;
    const c = EVAL_CASES[id];
    const voted = votes[id];
    const leftVer = c.flipAB ? "v1" : "v0";
    const rightVer = c.flipAB ? "v0" : "v1";
    const left = c[leftVer];
    const right = c[rightVer];

    tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.case === id));

    const choiceLabel =
      voted === "A"
        ? `你选择了回复 A（对应 ${leftVer}）`
        : voted === "B"
        ? `你选择了回复 B（对应 ${rightVer}）`
        : voted === "tie"
        ? "你认为两条回复差不多"
        : voted === "none"
        ? "你认为两条回复都不合适"
        : "";

    arena.innerHTML = `
      <div class="ea-prompt">
        <span class="section-coord is-teal">${c.meta}</span>
        <h3>用户说：“${c.prompt}”</h3>
        <div class="ea-rubric">
          <div class="ea-pass"><strong>通过标准：</strong>${c.pass}</div>
          <div class="ea-fail"><strong>失败红线：</strong>${c.fail}</div>
        </div>
      </div>
      <div class="ea-cols">
        <div class="ea-col ${voted && leftVer === "v1" ? "is-v1" : ""}">
          <div>
            <div class="ea-col-head">
              <span>${voted ? `回复 A · ${leftVer === "v1" ? "v1 迭代版" : "v0 基线版"}` : "匿名回复 A"}</span>
              ${voted ? `<span class="ea-ttft">单次实测 TTFT ${left.ttft}</span>` : ""}
            </div>
            <p class="ea-reply">${left.reply}</p>
          </div>
          ${
            !voted
              ? `<button type="button" class="ea-vote" data-vote="A">我选回复 A 更好</button>`
              : `<div class="ea-note">${left.note}</div>`
          }
        </div>
        <div class="ea-col ${voted && rightVer === "v1" ? "is-v1" : ""}">
          <div>
            <div class="ea-col-head">
              <span>${voted ? `回复 B · ${rightVer === "v1" ? "v1 迭代版" : "v0 基线版"}` : "匿名回复 B"}</span>
              ${voted ? `<span class="ea-ttft">单次实测 TTFT ${right.ttft}</span>` : ""}
            </div>
            <p class="ea-reply">${right.reply}</p>
          </div>
          ${
            !voted
              ? `<button type="button" class="ea-vote" data-vote="B">我选回复 B 更好</button>`
              : `<div class="ea-note">${right.note}</div>`
          }
        </div>
      </div>
      ${
        !voted
          ? `<div class="ea-neutral-bar">
              <span class="ea-ttft">也可以选择中立项（揭晓后支持重选）：</span>
              <div class="ea-neutral-actions">
                <button type="button" class="ea-vote-neutral" data-vote="tie">两条差不多</button>
                <button type="button" class="ea-vote-neutral" data-vote="none">两条都不合适</button>
              </div>
            </div>`
          : `<div class="ea-reveal-banner">
              <span><strong>${choiceLabel}</strong> — 已揭晓版本标识与单次实测观察。</span>
              <button type="button" class="ea-vote-neutral" id="eaRetryBtn">重新盲选本题</button>
            </div>`
      }
    `;

    arena.querySelectorAll("[data-vote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        votes[id] = btn.dataset.vote;
        if (badge) badge.textContent = `已体验 ${Object.keys(votes).length} / 4 例`;
        renderCase(id);
      });
    });

    arena.querySelector("#eaRetryBtn")?.addEventListener("click", () => {
      delete votes[id];
      if (badge) badge.textContent = `已体验 ${Object.keys(votes).length} / 4 例`;
      renderCase(id);
    });
  }

  tabs.forEach((t) => t.addEventListener("click", () => renderCase(t.dataset.case)));
  renderCase(currentId);
}

/* --------------------------------------------------------------------------
   6. Transparent Context Compression Explorer (12,925 → 6,898 chars)
   -------------------------------------------------------------------------- */
function initContextLab() {
  const slider = document.getElementById("clSlider");
  const turnsEl = document.getElementById("clTurns");
  const charsEl = document.getElementById("clChars");
  const savedEl = document.getElementById("clSaved");
  const pillEl = document.getElementById("clPill");
  const matrix = document.getElementById("clMatrix");
  if (!slider || !matrix) return;

  matrix.innerHTML = Array.from({ length: 30 }, () => `<span class="cl-cell"></span>`).join("");
  const cells = matrix.querySelectorAll(".cl-cell");

  function update(turns) {
    const ratio = (turns - 16) / (30 - 16);
    const chars = Math.round(6898 + ratio * (12925 - 6898));
    const savedPct = ((1 - chars / 12925) * 100).toFixed(1);
    const isEndpoint = turns === 16 || turns === 30;

    turnsEl.textContent = `${turns} 条`;
    charsEl.textContent = `${chars.toLocaleString("en-US")} 字符${isEndpoint ? "" : "（线性估算）"}`;
    savedEl.textContent = turns === 30 ? "0.0%（基线）" : `-${savedPct}%`;
    pillEl.textContent = turns === 30 ? "30 / 30 条 · 原始基线" : `${turns} / 30 条 · 字符体积 -${savedPct}%`;

    cells.forEach((c, i) => c.classList.toggle("is-kept", i < turns));
  }

  slider.addEventListener("input", () => update(Number(slider.value)));
  update(16);
}

/* --------------------------------------------------------------------------
   7A. V6 Module 2: Interactive 2026 Questionnaire Framework (82 Qs, 6 Dims)
   -------------------------------------------------------------------------- */
function initSurveyFramework() {
  const get = id => document.getElementById(id);
  const tabs = [...document.querySelectorAll('.s6nav button')];
  function activate(tab) {
    tabs.forEach(t=>{
      const active=t===tab;
      t.setAttribute('aria-selected',active);
      t.tabIndex=active?0:-1;
      get(t.getAttribute('aria-controls')).hidden=!active;
    });
  }
  tabs.forEach((t,i)=>{
    t.onclick=()=>activate(t);
    t.onkeydown=e=>{
      const j={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
      if(j===undefined)return;
      e.preventDefault();activate(tabs[j]);tabs[j].focus();
    };
  });
  activate(tabs[0]);
  function options(box,labels,start,select){
    box.innerHTML=labels.map(l=>`<button type="button">${l}</button>`).join('');
    const btns=[...box.children];
    btns.forEach((b,i)=>b.onclick=()=>{
      btns.forEach(el=>el.setAttribute('aria-pressed',el===b));
      select(i);
    });
    btns[start].onclick();
  }

  // Each pair is a short paraphrase of the 2026 questionnaire.
  const themes=[
    ['创新','11–21','岗位多，选择就多吗？','18|不同行业的就业选择有多丰富？','19|招聘岗位的数量有多充足？','把岗位数量和行业多样性分开问，能识别岗位多却集中在少数行业的情况。'],
    ['宜居','22–32','附近有设施，就一定方便吗？','22|步行 15 分钟内，能否找到买菜和就医购药的地方？','27|步行 15 分钟内，买菜、买药和买日用品方便吗？','一题问能否到达，一题问实际体验。两类设施都有，居民仍可能觉得不方便。'],
    ['美丽','33–44','离公园近，体验也好吗？','33|步行 10 分钟内有公园、绿地或健身绿道吗？','40|对附近公园的数量和景观品质满意吗？','可按步行范围内有无绿地分组，再看公园评价。数量与品质合在一题，无法单独归因。'],
    ['韧性','45–54','遭遇积水后，居民怎样评价排水？','46|近一年，是否遇到严重积水影响出行？','48|对城市排水防涝和雨天路面积水情况满意吗？','把亲身遇到的事件与日常评价分开，比较有无积水经历的居民如何打分。'],
    ['文明','55–69','见过志愿活动，就能感到邻里互助吗？','56|近一年在社区见过或参与过志愿活动吗？','64|对社区志愿服务、邻里互助的氛围满意吗？','可按是否接触过志愿活动分组。见过和参加过共用一个选项，不能由此推算参与率。'],
    ['智慧','70–78','手机办事，难在操作还是流程？','73|线上办事能否少交重复材料、少跑部门？','74|政务应用和小程序操作起来容易吗？','先用 Q70 区分使用经历，再看流程负担与操作难度。Q78 单独考察适老体验。']
  ];
  const quad=[
    ['覆盖不足','体验好','可追问是否使用配送服务或跨社区购物。'],
    ['覆盖充分','体验好','可了解哪些设施最常用，以及营业时间是否合适。'],
    ['覆盖不足','体验差','可先区分缺少哪类设施，再核查步行距离。'],
    ['覆盖充分','体验差','可追问价格、营业时间和排队情况，核实不便的原因。']
  ];
  options(get('s6dims'),themes.map(([label,range])=>`<b>${label}城市</b><span>Q${range}</span>`),1,i=>{
    const [name,range,title,a,b,note]=themes[i];
    const row=q=>{const [n,s]=q.split('|');return `<p class="s6row"><small>Q${n}</small>${s}</p>`};
    get('s6questions').innerHTML=`<small>${name}城市 · 题意简述</small><h4>${title}</h4>${row(a)}${row(b)}<p>${note}</p>`+
      (i===1?`<details><summary>查看四象限分析思路</summary><p>示例分组，未计算实际占比。向右覆盖更充分，向上满意度更高。</p><div class="s6quad" id="s6quad"></div><p id="s6explain"></p><p>Q22 两类都有算充分，只有一类或都没有算不足。Q27 满意及以上归为体验好，不满意及以下归为体验差。「一般」「不了解」「不清楚」另计。</p></details>`:'');
    if(i===1)options(get('s6quad'),quad.map(([x,y])=>x+'<b>'+y+'</b>'),3,k=>get('s6explain').textContent=quad[k][2]);
  });

  const method=get('s6method');
  const table=(cols,rows)=>`<table><thead><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
  options(get('s6gov'),['城市名称','字段对齐','题项演变'],0,i=>{
    if(!i){
      method.innerHTML=`<div class="s6grid"><div><small>2025 年 · 城市字段</small><h4>只搜「西安」，会漏掉多少条？</h4>
        <p>同一座城市有四种写法。去掉首尾空格后，我分别按原名和别名统计。</p><div class="s6group" id="s6alias"></div></div>
        <div><div class="s6big">483 → <strong>1,123</strong></div><b id="s6count"></b><p id="s6names"></p><p>原始记录未去重、未筛选有效卷。</p></div></div>`;
      options(get('s6alias'),['精确匹配','合并别名'],1,j=>{
        get('s6count').textContent=j?'多匹配 640 条原始记录':'仅匹配 483 条原始记录';
        get('s6names').textContent=j?'西安、西安市、陕西西安、陕西省西安市':'只统计填写「西安」的记录';
        method.querySelector('.s6big').classList.toggle('exact',!j);
      });
    }else if(i===1){
      method.innerHTML=`<h4>城市名称在哪一列？</h4><p>我先核对题意，再将不同列的城市名称映射到同一字段 city。</p>`+
      table(['年度','总列数','城市字段','原始记录'],[['2024','37','第 7 列','60,208'],['2025','49','第 8 列','74,793'],['2026','88','第 14 列','24,363']]);
    }else{
      method.innerHTML=`<h4>就业机会能直接算同比吗？</h4>`+table(['年度','题号','测量内容'],[['2024','Q08','机会数量、选择和求职结果'],['2025','Q09','种类与获取难度'],['2026','Q18 / Q19','行业选择和岗位数量分开问']])+
      `<p>题意改变后，即使统一分值，仍应分年展示。</p><details><summary>排序题改成多选题后怎么算？</summary><p>2024 年 Q30 全量排序，2025 年 Q41 选前三并排序，2026 年 Q80 最多勾选三项。最后一题只能统计提及频率，不能与排序加权分混算。</p></details>`;
    }
  });

  // 2025 chapter 9, figures 9-4, 9-9 and 9-6 respectively.
  const scores=[[
        { name: "1–3 年", survival: 3.636, opportunity: 3.716, identity: 3.357 },
        { name: "3–10 年", survival: 3.559, opportunity: 3.606, identity: 3.323 },
        { name: "10 年以上", survival: 3.604, opportunity: 3.726, identity: 3.366 },
      ],
[
        { name: "低收入", survival: 3.529, opportunity: 3.671, identity: 3.315 },
        { name: "中低收入", survival: 3.637, opportunity: 3.732, identity: 3.363 },
        { name: "中高收入", survival: 3.736, opportunity: 3.772, identity: 3.427 },
        { name: "高收入", survival: 3.491, opportunity: 3.508, identity: 3.337 },
      ],
[
        { name: "18–34 岁", survival: 3.563, opportunity: 3.634, identity: 3.319 },
        { name: "34–54 岁", survival: 3.607, opportunity: 3.716, identity: 3.339 },
        { name: "55 岁以上", survival: 3.413, opportunity: 3.431, identity: 3.252 },
      ]];
  const metrics=['发展机会','生存需要','精神认同'];
  const fields=['opportunity','survival','identity'];
  const findings=[
    ['居住 3–10 年的群体对发展机会评分最低。','居住 1–3 年的群体对生存需要评分最高。','三组的精神认同评分接近，居住 3–10 年的群体略低。'],
    ['发展机会评分在中高收入组最高，高收入组最低。','中高收入组对生存需要评分最高，高收入组最低。','中高收入组的精神认同评分最高，低收入组最低。'],
    ['55 岁以上组对发展机会评分最低。','34–54 岁组对生存需要评分最高。','青年组和中年组的精神认同评分相近，55 岁以上组略低。']
  ];
  let group=0,metric=0;
  function plot(){
    const data=scores[group],vals=data.map(r=>r[fields[metric]]);
    const hi=Math.max(...vals),lo=Math.min(...vals);
    get('s6chart').innerHTML=`<div><small>2025 年 · ${metrics[metric]}均分（满分 5 分）</small>
      ${data.map((r,i)=>`<button type="button" class="s6dot" style="--point:${(vals[i]-3.2)/.6*100}%" aria-label="${r.name}，${vals[i].toFixed(3)} 分"><span>${r.name}</span><i></i><b>${(Math.round(vals[i]*1000/10)/100).toFixed(2)}</b></button>`).join('')}
      <div class="s6axis"><span>3.2</span><span>3.5</span><span>3.8</span></div>
      <p id="s6precise">点选各组查看三位小数</p></div>
      <div><small>组间最高与最低相差 ${(hi-lo).toFixed(3)} 分</small><h4>${findings[group][metric]}</h4>
      <p>${['这些评分来自不同居民，不能据此推断同一个人住得越久，评价就越低。','各组收入不同，职业和所在城市也可能不同，不能单独归因于收入。','书稿两组都包含 34 岁，分界待核对。评分差异不能说明具体原因。'][group]}</p>
      <details><summary>查看完整数据与来源</summary>${table(['群体',...metrics],data.map(r=>[r.name,...fields.map(f=>r[f].toFixed(3))]))}
      <p>《面向中国式现代化的城市高质量发展综合评价 2025》第九章图 9-${[4,9,6][group]} 对应正文。仅比较分组均值，未检验统计显著性。</p></details></div>`;
    get('s6chart').querySelectorAll('button').forEach((btn,i)=>{
      btn.onclick=btn.onfocus=btn.onmouseenter=()=>{
        get('s6precise').textContent=data[i].name+' · '+metrics[metric]+' '+vals[i].toFixed(3)+' 分';
      };
    });
  }
  options(get('s6seg'),['居住时长','收入','年龄'],0,i=>{group=i;plot()});
  options(get('s6metric'),metrics,0,i=>{metric=i;plot()});
}

function initChinaMapBanner() {
  const canvas = document.getElementById("chinaMapCanvas");
  const tagEl = document.getElementById("cmbTag");
  if (!canvas || !window.CHINA_MAP) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { provinces, lines } = window.CHINA_MAP;
  const HUBS = [
    { name: "西安", lon: 108.94, lat: 34.26, hub: true },
    { name: "北京", lon: 116.40, lat: 39.90 },
    { name: "上海", lon: 121.47, lat: 31.23 },
    { name: "广州", lon: 113.26, lat: 23.13 },
    { name: "成都", lon: 104.07, lat: 30.67 },
    { name: "武汉", lon: 114.30, lat: 30.59 },
    { name: "沈阳", lon: 123.43, lat: 41.80 },
    { name: "乌鲁木齐", lon: 87.62, lat: 43.82 },
    { name: "昆明", lon: 102.71, lat: 25.04 },
    { name: "杭州", lon: 120.15, lat: 30.27 },
    { name: "哈尔滨", lon: 126.64, lat: 45.75 },
    { name: "拉萨", lon: 91.11, lat: 29.65 },
  ];

  let visible = false;
  new IntersectionObserver(
    (entries) => { visible = entries[0]?.isIntersecting ?? false; },
    { threshold: 0.05 }
  ).observe(canvas);

  let w = 0, h = 0, dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function proj(lon, lat) {
    // Fit 100% of China bounds: lon [73.5, 135.1] (span 61.6), lat [3.4, 53.6] (span 50.2)
    const scale = Math.min((w - 48) / 63, (h - 28) / 57.5);
    const cx = w * 0.56;
    const cy = h * 0.50;
    return [cx + (lon - 104.3) * scale, cy - (lat - 28.5) * scale * 1.12];
  }

  function unproj(x, y) {
    const scale = Math.min((w - 48) / 63, (h - 28) / 57.5);
    const cx = w * 0.56;
    const cy = h * 0.50;
    return [(x - cx) / scale + 104.3, 28.5 - (y - cy) / (scale * 1.12)];
  }

  function pip(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi) {
        inside = !inside;
      }
    }
    return inside;
  }

  let hoverProv = "";
  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const [lon, lat] = unproj(e.clientX - rect.left, e.clientY - rect.top);
    let found = "";
    for (let i = 0; i < provinces.length; i++) {
      const p = provinces[i];
      if (p.r.some((ring) => pip(lon, lat, ring))) {
        found = p.n;
        break;
      }
    }
    if (found !== hoverProv) {
      hoverProv = found;
      if (tagEl) {
        tagEl.textContent = found
          ? `当前悬停：${found} · 全国 34 省级矢量底图（示意）`
          : "全国 34 省级矢量底图 · 视觉示意";
      }
    }
  }, { passive: true });

  canvas.addEventListener("pointerleave", () => {
    hoverProv = "";
    if (tagEl) tagEl.textContent = "全国 34 省级矢量底图 · 视觉示意";
  });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startTs = performance.now();

  function draw(now) {
    requestAnimationFrame(draw);
    if (!visible || !w || !h) return;
    const t = reduced ? 0.5 : (now - startTs) * 0.001;
    ctx.clearRect(0, 0, w, h);

    // Subtle lat/lon graticule covering full extent (3.4N - 53.6N)
    ctx.strokeStyle = "rgba(68, 104, 140, 0.065)";
    ctx.lineWidth = 1;
    for (let lon = 80; lon <= 130; lon += 10) {
      const [x1, y1] = proj(lon, 3);
      const [x2, y2] = proj(lon, 55);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    for (let lat = 10; lat <= 50; lat += 10) {
      const [x1, y1] = proj(72, lat);
      const [x2, y2] = proj(136, lat);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }

    // Draw all 34 real provinces
    provinces.forEach((p) => {
      const isShaanxi = p.n.includes("陕西");
      const isHover = p.n === hoverProv;
      ctx.fillStyle = isHover
        ? "rgba(68, 104, 140, 0.22)"
        : isShaanxi
        ? "rgba(194, 120, 45, 0.18)"
        : "rgba(194, 120, 45, 0.065)";
      ctx.strokeStyle = isHover
        ? "rgba(68, 104, 140, 0.72)"
        : "rgba(140, 106, 74, 0.36)";
      ctx.lineWidth = isHover ? 1.35 : 0.85;

      p.r.forEach((ring) => {
        ctx.beginPath();
        ring.forEach(([lon, lat], idx) => {
          const [x, y] = proj(lon, lat);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    });

    // Official maritime / boundary lines (including full South China Sea Ten-Dash Line)
    ctx.strokeStyle = "rgba(140, 106, 74, 0.72)";
    ctx.lineWidth = 1.25;
    (lines || []).forEach((seg) => {
      ctx.beginPath();
      seg.forEach(([lon, lat], idx) => {
        const [x, y] = proj(lon, lat);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    // Animated survey arcs from Xi'an
    const [ox, oy] = proj(HUBS[0].lon, HUBS[0].lat);
    for (let i = 1; i < HUBS.length; i++) {
      const [tx, ty] = proj(HUBS[i].lon, HUBS[i].lat);
      const mx = (ox + tx) * 0.5;
      const my = (oy + ty) * 0.5 - Math.hypot(tx - ox, ty - oy) * 0.17;

      ctx.strokeStyle = "rgba(68, 104, 140, 0.28)";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.quadraticCurveTo(mx, my, tx, ty);
      ctx.stroke();

      const u = (t * 0.3 + i * 0.11) % 1;
      const inv = 1 - u;
      const px = inv * inv * ox + 2 * inv * u * mx + u * u * tx;
      const py = inv * inv * oy + 2 * inv * u * my + u * u * ty;
      ctx.fillStyle = "#C2782D";
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pulsing city nodes + labels
    ctx.font = "500 10.5px 'Noto Sans SC', sans-serif";
    HUBS.forEach((c, i) => {
      const [x, y] = proj(c.lon, c.lat);
      const pulse = (t * 0.65 + i * 0.17) % 1;
      ctx.strokeStyle = c.hub
        ? `rgba(194, 120, 45, ${(1 - pulse) * 0.55})`
        : `rgba(68, 104, 140, ${(1 - pulse) * 0.42})`;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(x, y, 2.8 + pulse * (c.hub ? 12 : 8.5), 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = c.hub ? "#C2782D" : "#44688C";
      ctx.beginPath();
      ctx.arc(x, y, c.hub ? 4 : 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(26, 32, 40, 0.78)";
      ctx.fillText(c.name, x + 6, y + 3);
    });
  }
  requestAnimationFrame(draw);
}


function initExplainableMapper() {
  const drawer = document.getElementById("mapperDrawer");
  const openBtns = [
    document.getElementById("profileOpenMapper"),
    document.getElementById("mobileOpenMapperBtn"),
  ].filter(Boolean);
  const closeBtn = document.getElementById("closeMapperBtn");
  const input = document.getElementById("mapperInput");
  const runBtn = document.getElementById("mapperRunBtn");
  const output = document.getElementById("mapperOutput");
  if (!drawer) return;

  function open() {
    if (!drawer.open) drawer.showModal();
    setTimeout(() => input?.focus(), 60);
  }
  function close() {
    if (drawer.open) drawer.close();
  }

  openBtns.forEach((b) => b.addEventListener("click", open));
  closeBtn?.addEventListener("click", close);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) close();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      drawer.open ? close() : open();
    }
  });

  document.querySelectorAll("[data-jd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = MAPPER_PRESETS[chip.dataset.jd] || "";
      runMatch();
    });
  });

  function jumpToTarget(selector) {
    close();
    const target = document.querySelector(selector);
    if (!target) return;
    // Auto-expand if inside a <details>
    const parentDetails = target.closest("details");
    if (parentDetails) parentDetails.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.classList.add("is-spotlight");
    setTimeout(() => target.classList.remove("is-spotlight"), 1600);
  }

  function runMatch() {
    const raw = (input.value || "").trim().toLowerCase();
    if (!raw) {
      output.innerHTML = `<p class="md-note">请先粘贴目标岗位 JD，或点击上方预设样例。</p>`;
      return;
    }

    const hits = [];
    const partials = [];

    MAPPER_DIMENSIONS.forEach((dim) => {
      const matched = dim.keywords.filter((k) => raw.includes(k));
      if (matched.length >= 2) hits.push({ dim, matched });
      else if (matched.length === 1) partials.push({ dim, matched });
    });

    const mentionsSql = /\b(sql|mysql|postgresql|hive|spark\s*sql)\b/.test(raw);
    const sqlDisclosure = mentionsSql
      ? `<p class="md-note" style="margin-top:8px"><strong>能力边界说明：</strong>JD 中提及 SQL/数据库。我调研项目中的数据处理与建库脚本系借助 AI 生成，当前不具备独立熟练手写复杂 SQL 的能力，更擅长调研统筹、数据分析与指标口径核查。</p>`
      : "";

    if (!hits.length && !partials.length) {
      output.innerHTML = `
        <div class="ev-group">
          <span class="ev-group-title is-none">未在本站找到对应证据</span>
          <p class="md-note">
            当前粘贴的岗位要求与我的三个作品方向（空间交互 / 情感陪伴与评测 / 社会调研与数据分析）未命中关键词。我不会为不匹配的岗位编造高分，建议直接对照简历或约聊确认。
          </p>
          ${sqlDisclosure}
        </div>
      `;
      return;
    }

    let html = sqlDisclosure;
    if (hits.length) {
      html += `<div class="ev-group"><span class="ev-group-title is-hit">有明确站内证据（${hits.length} 项）</span>`;
      hits.forEach(({ dim, matched }) => {
        html += `<button type="button" class="ev-card" data-jump="${dim.jump}">
          <strong>${dim.name}</strong>
          <span>${dim.evidence}</span>
          <em>命中词：${matched.slice(0, 5).join(" / ")} · 点击定位对应作品 →</em>
        </button>`;
      });
      html += `</div>`;
    }

    if (partials.length) {
      html += `<div class="ev-group"><span class="ev-group-title is-partial">部分相关线索（${partials.length} 项）</span>`;
      partials.forEach(({ dim, matched }) => {
        html += `<button type="button" class="ev-card" data-jump="${dim.jump}">
          <strong>${dim.name}</strong>
          <span>${dim.evidence}</span>
          <em>仅命中单个词（${matched[0]}），建议点击后结合具体项目判断是否符合岗位预期 →</em>
        </button>`;
      });
      html += `</div>`;
    }

    output.innerHTML = html;
    output.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToTarget(btn.dataset.jump));
    });
  }

  runBtn?.addEventListener("click", runMatch);
}

/* --------------------------------------------------------------------------
   9. Deep-link Auto-Expand (#act-eval, #banyuTechDetails, #morphPostmortem)
   -------------------------------------------------------------------------- */
function handleDeepLinkAutoExpand() {
  function syncHash() {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (!el) return;
    const details = el.closest("details") || (el.tagName === "DETAILS" ? el : null);
    if (details) details.open = true;
  }
  window.addEventListener("hashchange", syncHash);
  syncHash();
}

/* --------------------------------------------------------------------------
   10. Contact One-Click Copy Toast
   -------------------------------------------------------------------------- */
function initContactCopy() {
  const toast = document.getElementById("toast");
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`已复制邮箱：${val}`);
      } catch {
        showToast(`请手动复制：${val}`);
      }
    });
  });
}
