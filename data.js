/* 日常只需修改此文件。文字格式为 [中文, English]。 */
window.STUDIO_DATA = {
  // 上传 OC 图片到 assets 后，将空字符串改为 "assets/oc.png"。
  heroImage: "",
  // 在 GitHub 上传图片后，在 gallery 中添加一条记录。
  // 没有图片路径时会显示标有 SAMPLE 的装饰封面。
  gallery: [
    { category: "head", title: ["头像例图", "Headshot samples"], image: "", caption: ["在这里添加你的头像作品", "Add your headshot artwork here"] },
    { category: "half", title: ["半身例图", "Half-body samples"], image: "", caption: ["在这里添加你的半身作品", "Add your half-body artwork here"] },
    { category: "chibi", title: ["Q 版例图", "Chibi samples"], image: "", caption: ["在这里添加你的 Q 版作品", "Add your chibi artwork here"] }
  ],
  categories: [
    { id: "chibi", name: ["QQ 人", "Chibi"], color: "#f2ca72", variants: [
      { name: ["半身", "Half-body"], rm: 18, ntd: 162 },
      { name: ["全身", "Full-body"], rm: 25, ntd: 225 }
    ], notes: [["双人价格 ×2。", "Two characters: ×2."]] },
    { id: "head", name: ["大头", "Headshot"], color: "#e6a85b", variants: [
      { name: ["彩色", "Color"], rm: 65, ntd: 585 },
      { name: ["黑白", "B&W"], rm: 38, ntd: 342 }
    ], notes: [] },
    { id: "bust", name: ["单人胸像", "Single Bust Portrait"], color: "#e9bb76", variants: [
      { name: ["单人胸像", "Single bust"], rm: 75, ntd: 675 }
    ], notes: [] },
    { id: "half", name: ["半身", "Half-body"], color: "#dca36b", variants: [
      { name: ["草图半身", "Half-body sketch"], rm: 35, ntd: 315 },
      { name: ["竖屏单人半身", "Single half-body portrait"], rm: 88, ntd: 792 },
      { name: ["竖屏双人半身", "Duo half-body portrait"], rm: 170, ntd: 1530 },
      { name: ["单人半身", "Single half-body"], rm: 80, ntd: 720 },
      { name: ["双人半身", "Duo half-body"], rm: 150, ntd: 1350 }
    ], notes: [
      ["草图双人价格 ×2。", "Two-character sketches: ×2."],
      ["竖屏半身范围可至膝上。普通双人半身膝上加 RM10。", "Vertical portraits can extend to the knees. Standard duo half-body: knee-up +RM10."],
      ["可参考简易背景与光影例图。", "See samples for simple backgrounds and lighting."]
    ] },
    { id: "combo", name: ["半身＋全身组合", "Half + Full Combo"], color: "#efc988", variants: [
      { name: ["单人组合页", "Single-character combo"], rm: 180, ntd: 1620 }
    ], notes: [
      ["半身与全身服设不同，按复杂程度加价。", "Different outfits may cost extra depending on complexity."],
      ["请提供动作、表情、元素与大致排版。", "Please provide pose, expression, elements and rough layout."]
    ] },
    { id: "day", name: ["包天", "Full-Day Package"], color: "#e4b654", variants: [
      { name: ["单人底价", "Starting price, one character"], rm: 250, ntd: 2250, from: true }
    ], notes: [
      ["至少 3 张图，包含半身与大头，欢迎自由打赏。", "At least 3 artworks, including a half-body and headshot. Tips are welcome."],
      ["可提供希望的元素与动作。直接出成稿，无中途确认，完成后可小改。", "Request elements and poses. No WIP checks. Minor revisions are allowed after completion."]
    ] }
  ],
  scope: [
    ["接稿范围：所有物种、二游／乙女向角色。福瑞可尝试，目前暂无例图。", "All species and gacha / otome characters. Furry characters are welcome to try, with no samples yet."],
    ["不接 G 向 R18、断肢类与《我的英雄学院》相关委托。", "No R18 gore, amputee-themed requests, or My Hero Academia commissions."],
    ["未定事件簿中左然与莫弈的梦向委托需另行商量。", "Self-shipping requests for Artem Wing and Vyn Richter from Tears of Themis require discussion."],
    ["请提供具体动作与表情要求。", "Please provide specific pose and expression requirements."]
  ],
  rules: [
    ["收到总金额 30% 定金后开始排单。", "A 30% deposit is required to join the waitlist."],
    ["草稿确认后 3 天内完成。", "Completion within 3 days after sketch confirmation."],
    ["可修改 3 次，超出后按内容收费，RM5 起。", "Up to 3 revisions. Additional changes start from RM5."],
    ["复杂设定加 RM10–30。", "Complex designs add RM10–30."],
    ["商用 ×2。稿件买断 ×3。未买断稿件可作为例图展示，买断稿件未经许可不公开。", "Commercial use ×2. Buyout ×3. Non-buyout work may be displayed; buyout work stays private without permission."],
    ["取消或失联不退定金。请提供具体动作与表情，不接纯自由发挥。", "Deposits are non-refundable on cancellation or ghosting. Specific poses and expressions are required."],
    ["成稿会有少量杂线，无法完全清理。", "Finished artwork may retain some stray lines."]
  ],
  payment: [
    ["TNG、Bank in。", "TNG, bank transfer."],
    ["支付宝／CNY 与 TWD 需通过第三方代汇，手续费由委托人承担。", "CNY and TWD via a third-party exchanger. The client covers fees."],
    ["由画师协助代汇时，需配合付款确认流程并加入群聊沟通。", "If using the artist's exchanger, please join a group chat for payment confirmation."]
  ],
  process: [
    ["30% 定金", "30% deposit"], ["草图", "Sketch"], ["底色", "Base colour"],
    ["完稿", "Final artwork"], ["尾款", "Remaining balance"]
  ],
  contact: {
    facebook: "https://www.facebook.com/groups/2080512078860707/user/61577709077897/",
    discord: "sake612"
  },
  // 演示数据。只填写愿意公开的项目编号或类型，不写客户私人资料。
  queue: {
    demo: true,
    updated: "",
    items: [
      { id: "DEMO-01", type: ["单人半身", "Single half-body"], status: "waiting" },
      { id: "DEMO-02", type: ["Q 版全身", "Chibi full-body"], status: "waiting" },
      { id: "DEMO-03", type: ["彩色头像", "Color headshot"], status: "progress" },
      { id: "DEMO-04", type: ["单人胸像", "Single bust"], status: "done" }
    ]
  }
};
