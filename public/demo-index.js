const recordings={
 "agent7-lg": {
  "by": "LangChain",
  "date": "2024-12-14",
  "title": "中断与人工审批",
  "url": "https://www.youtube.com/watch?v=6t7YJcEFUIY",
  "method": "在图执行时插入人工确认，观察 interrupt 如何把控制权交给用户。",
  "result": "没有核实进程崩溃后重放和去重写入的完整结果。",
  "marks": [],
  "extra": [
   "第三方演练 · 检查点回退",
   "OOZucZfh-QA",
   0
  ],
  "official": false
 },
 "agent7-oa": {
  "by": "OpenAI",
  "date": "2025-09-02",
  "title": "工作区管理与设计 Agent 交接",
  "url": "https://www.youtube.com/watch?v=rpj1m0wYs8M",
  "method": "从语音请求开始，主控调用工具，再把设计任务交给另一名 Agent。",
  "result": "观察交接后的语音回应。演示使用实时语音场景，未覆盖本页的退款权限测试。",
  "marks": [],
  "extra": [
   "第三方演练 · Python 交接",
   "qsk5V7AbFEY",
   0
  ],
  "official": true
 },
 "agent7-sim": {
  "by": "Sim AI",
  "date": "2026-07-05",
  "title": "从消息栈到下游输出",
  "url": "https://www.youtube.com/watch?v=0jPvuMcCkMQ",
  "method": "跟随 Agent 节点查看输入、模型选择和工具调用。",
  "result": "查看本次运行交给下游节点的输出包。另附日志导出教学。",
  "marks": [
   [
    53,
    "输入消息"
   ],
   [
    96,
    "工具调用"
   ],
   [
    119,
    "输出包"
   ]
  ],
  "extra": [
   "工程师讲解运行日志",
   "lu6-8JS5KoQ",
   0
  ],
  "official": true
 },
 "agent7-crew": {
  "by": "CrewAI",
  "date": "2024-10-14",
  "title": "销售流程执行与结构化结果",
  "url": "https://www.youtube.com/watch?v=MTb5my6VOT8",
  "method": "把线索筛选、打分与文案生成接入同一 Flow，查看流程图后执行。",
  "result": "定位到 JSON 结果，核对每条线索的处理输出。旧版界面仅供参考。",
  "marks": [
   [
    39,
    "示例流程"
   ],
   [
    224,
    "运行"
   ],
   [
    263,
    "执行过程"
   ],
   [
    342,
    "JSON"
   ]
  ],
  "extra": null,
  "official": true
 },
 "agent7-mcp": {
  "by": "Microsoft Reactor",
  "date": "2025-08-18",
  "title": "Python 工具服务与客户端联调",
  "url": "https://www.youtube.com/watch?v=FBO8HCEKu4A",
  "method": "从 Python 服务创建开始，查看 Inspector 测试与客户端集成。",
  "result": "这是微软的公开培训，未核实最小权限、取消和响应限制三项的最终结果。",
  "marks": [
   [
    1800,
    "创建服务"
   ],
   [
    2400,
    "客户端联调"
   ]
  ],
  "extra": [
   "第三方演练 · Inspector 调用",
   "oq3dkNm51qc",
   459
  ],
  "official": false
 },
 "agent7-studio": {
  "by": "Langflow",
  "date": "2025-01-13",
  "title": "工具接线与 Playground 验证",
  "url": "https://www.youtube.com/watch?v=_prClwjtPdU",
  "method": "把计算器接入 Agent，连接聊天输入和输出，在 Playground 提交测试问题。",
  "result": "对照工具调用日志和最终回答，核实计算器是否参与生成。",
  "marks": [],
  "extra": null,
  "official": true
 },
 "agent7-n8": {
  "by": "n8n",
  "date": "2025-11-13",
  "title": "工作流评估现场演示",
  "url": "https://www.youtube.com/watch?v=1a-bYvfKoLc",
  "method": "用评估触发器、数据表和参考答案运行测试。",
  "result": "检查工作流的评分结果，比较提示词或模型调整前后的表现。",
  "marks": [
   [
    382,
    "评估方法"
   ],
   [
    680,
    "现场演示"
   ]
  ],
  "extra": null,
  "official": true
 },
 "agent7-goose": {
  "by": "goose OSS",
  "date": "2025-06-19",
  "title": "并行 Agent 隔离与选取结果",
  "url": "https://www.youtube.com/watch?v=pGce9T4E5Yw",
  "method": "两个 Agent 在各自容器中处理同一代码库的不同改动。",
  "result": "通过 Git 检查差异并决定保留哪份结果。另附子配方教学。",
  "marks": [
   [
    80,
    "隔离环境"
   ],
   [
    270,
    "并行任务"
   ],
   [
    390,
    "选择结果"
   ]
  ],
  "extra": [
   "子配方与并行执行",
   "1szmJSKInnU",
   420
  ],
  "official": true
 },
 "agent7-trace": {
  "by": "LangChain",
  "date": "2026-11-17",
  "title": "缺货订单的回归实验",
  "url": "https://www.youtube.com/watch?v=9tB7ARhlDPQ",
  "method": "先跑基线，找到错误接受缺货配料的订单，增加库存校验再重跑。",
  "result": "逐条比较两次实验，确认旧失败是否修复，以及原有通过项是否保持。",
  "marks": [
   [
    109,
    "基线"
   ],
   [
    161,
    "初次结果"
   ],
   [
    219,
    "修复"
   ],
   [
    252,
    "复测对比"
   ]
  ],
  "extra": null,
  "official": true
 },
 "agent7-mastra": {
  "by": "Mastra",
  "date": "2026-03-01",
  "title": "失败样本与实验对照",
  "url": "https://www.youtube.com/watch?v=R6pjAdGhxhQ",
  "method": "创建数据集，手动添加或导入样本，执行候选方案。",
  "result": "查看失败的工具调用、实际输出与预期答案，并排核对实验差异。",
  "marks": [],
  "extra": null,
  "official": true
 }
};