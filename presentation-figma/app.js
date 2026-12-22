/* ============================================================
   Portfolio Presentation — local presentation tool
   - Deck switcher (Core Redesign / Blocky)
   - Builder: slide navigator + editable presenter notes
   - Present  /  Present with notes
   - Export editable .pptx (PptxGenJS) with notes
   ============================================================ */

const IMG = "../assets/images/";

/* Set to false to show the real portfolio images instead of placeholders. */
const USE_PLACEHOLDERS = true;

function mediaImg(src, alt) {
  return USE_PLACEHOLDERS
    ? `<div class="ph"><span>Image placeholder</span></div>`
    : `<img src="${src}" alt="${alt || ""}">`;
}

/* ---------- DECK DATA ---------- */
const DECKS = {
  core: {
    id: "core",
    kicker: "Core Platform Redesign",
    name: "Redesigning Block Builder's Workspace",
    meta: "Shipped internal platform · 50+ teams · +8.6% satisfaction",
    thumb: IMG + "WF-New-IA-1.png",
    slides: [
      /* 01 — Title + outcome */
      {
        layout: "hero",
        h: "Redesigning Block Builder's workspace and navigation",
        meta: [
          { label: "Role", value: "Lead Product Designer" },
          { label: "Length", value: "5 months" },
          { label: "Team", value: "Content Platform" },
          { label: "Year", value: "2025" },
          { label: "Collaboration", value: "1 PM, 5 Engineers, 1 EM" }
        ],
        video: "../assets/videos/wayfair-core",
        img: IMG + "WF-New-IA-1.png",
        notes: "I led a workspace redesign for Block Builder, an internal platform at Wayfair that 50-plus teams use to build the experiences customers see on the site. The platform had grown a lot, but the workspace hadn't kept up. I led this end to end, and we shipped it with an 8.6 percent lift in satisfaction. I'm still adding the business impact number here."
      },
      /* 01a — Agenda */
      {
        layout: "agenda",
        h: "Agenda",
        items: [
          "Context",
          "The challenge",
          "The problems",
          "Design directions",
          "The solution",
          "Impact & takeaways"
        ],
        notes: ""
      },
      /* 01b — Wayfair context */
      {
        layout: "split",
        titleSm: true,
        realMedia: true,
        mediaFull: true,
        h: "Wayfair is a leading home e-commerce platform, serving <span class=\"hl-mark\">5.8M</span> visits daily and generating <span class=\"hl-mark\">~$13B</span> in annual gross revenue.",
        img: IMG + "wayfair.webp",
        notes: ""
      },
      /* 02 — What is Block Builder */
      {
        layout: "figure",
        realMedia: true,
        fullWidth: true,
        titleSm: true,
        titleFull: true,
        topAlign: true,
        figBuild: true,
        step0Cap: "BLOCK BUILDER BEFORE THE REDESIGN",
        h: "Block Builder is an internal CMS used by 7 job roles across 50+ teams, powering 95% of storefront traffic across Wayfair.com.",
        hDim: "powering 95% of storefront traffic across Wayfair.com.",
        imgStep0: IMG + "Block-Builder-UI.webp",
        imgStep0Bg: "#F1EFEB",
        img: IMG + "what-is-bb-nobackground.png",
        caps: [
          { t: "BLOCK BUILDER" },
          { t: "WAYFAIR.COM" }
        ],
        notes: "Quick bit of context first. Block Builder is Wayfair's internal CMS where teams build and manage customer-facing experiences. Then, it powers 95% of storefront traffic across Wayfair.com, where those experiences come to life."
      },
      /* 03a — One platform, 7 job roles, one shared platform */
      {
        layout: "jobflow",
        titleSm: true,
        titleFull: true,
        eyebrow: "THE CHALLENGE",
        h: "One platform. 7 job roles. Very different jobs.",
        hDim: "Very different jobs.",
        img: IMG + "Block-Builder-UI.webp",
        platformLabel: "One shared platform",
        rows: [
          { role: "Product", job: "A/B Testing & Experiments", c: "gray", icon: "flask" },
          { role: "Engineering", job: "Change Log & Debugging", c: "gray", icon: "clock" },
          { role: "Business Analytics", job: "Analyze Block Performance", c: "gray", icon: "blocks" },
          { role: "Commercial", job: "Target Experiences", c: "gray", icon: "locate" },
          { role: "Marketing", job: "Pages & Versions", c: "gray", icon: "filebox" },
          { role: "Design", job: "Build Experiences", c: "gray", icon: "globe" },
          { role: "Data Science", job: "Analyze Experiments", c: "gray", icon: "trend" }
        ],
        notes: "Seven job roles, all working in one shared platform, but each doing very different jobs. Product runs experiments, Marketing builds pages and campaigns, Commercial targets audiences, Engineering debugs, Design iterates, and Data Science and Business Analytics analyze, all in Block Builder."
      },
      /* 03a-copy — Duplicate of "7 user groups. 8 features. One fixed workspace." */
      {
        layout: "userresult",
        titleSm: true,
        titleFull: true,
        topAlign: true,
        pushIn: true,
        h: "8 features.<br>One fixed workspace.",
        titleLeft: true,
        titleColW: "0.72fr",
        bigMediaImg: true,
        hideUsers: true,
        hideRisks: true,
        colLabels: ["", "", ""],
        img: IMG + "wf-old-layout-example-presentation.png",
        mediaBg: "#F1EFEB",
        features: ["Locales", "Previews", "Block Trees", "Versions", "Block Groups", "Targeted Instances", "Experiments", "Notifications"],
        notes: "Seven user groups, eight features, all in one fixed workspace."
      },
      /* 03a2 — The friction was built into the workflow -> the business opportunity */
      {
        layout: "userresult",
        titleSm: true,
        titleFull: true,
        topAlign: true,
        pushIn: true,
        eyebrow: "THE OPPORTUNITY",
        h: "1B+ requests a day. Every minute of friction compounds.",
        hideUsers: true,
        mediaNarrow: true,
        colLabels: ["", "The friction was built into the workflow", "The business opportunity"],
        img: IMG + "wf-old-layout-example-presentation.png",
        mediaBg: "#F1EFEB",
        revealImg: IMG + "WF-1B-screenshot.PNG",
        risks: [
          { num: "$191.8K", label: "Annual productivity value" },
          { num: "$5M", label: "Incremental gross revenue", sub: "$1M contribution profit" }
        ],
        notes: "As new teams, workflows, and features were added, the workspace stayed the same. The friction was built into the workflow, and at more than a billion requests a day, small inefficiencies add up. Modeled over a year, that's roughly $191.8K in productivity capacity, up to $5M in incremental gross revenue (about $1M contribution profit), against $19.4K–$20.0K in incremental infrastructure cost."
      },
      /* 04b — Project challenge */
      {
        layout: "statement",
        tag: "PROJECT CHALLENGE",
        plainTag: true,
        full: true,
        bigQ: true,
        q: "Everyone knew Block Builder was hard to use.<br>No one had a practical way to fix it.",
        notes: ""
      },
      /* 04a — The inefficiency came from two parts */
      {
        layout: "duo",
        titleSm: true,
        titleFull: true,
        revealB: true,
        eyebrow: "USER PROBLEMS",
        h: "Two problems. Two levels.",
        cols: [
          { title: "A · Structure across the workspace", desc: "Too many features competing for the same space.", img: IMG + "wf-A-slide5.png", pad: "28px 0" },
          { title: "B · Navigation within the page", desc: "Blocks buried deep in the hierarchy.", img: IMG + "wf-problem2-presentation.png", pad: "0 28px" }
        ],
        notes: "The inefficiency came from two parts of the experience. First, the workspace structure, users had to scan through capabilities they didn't need. Second, the page hierarchy, users had to drill through layers to reach the block they needed."
      },
      /* 04 — Problem A */
      {
        layout: "cols",
        eyebrow: "PROBLEM A · ACROSS THE WORKSPACE",
        titleSm: true,
        titleFull: true,
        midAlign: true,
        bigMedia: true,
        h: "One workspace wasn't built for different workflows.",
        colTemplate: "1fr",
        cols: [
          { videoPlain: "../assets/videos/wf-problem1", bg: "#F1EFEB" }
        ],
        notes: "The first problem was finding features. Targeting, experimentation, block groups, they all lived in one long list. Different roles needed different things, but everyone scanned the same list. This one was really a structural problem. The team already knew that adding more into one column wouldn't scale."
      },
      /* 04a-hmw — Solving Problem A */
      {
        layout: "statement",
        bg: "#141414",
        tag: "SOLVING PROBLEM A · WORKSPACE STRUCTURE",
        plainTag: true,
        full: true,
        q: "How might we give different features a clearer home?",
        notes: ""
      },
      /* Appendix — How I designed within the constraint */
      {
        layout: "threeup",
        realMedia: true,
        h: "How I shaped the direction",
        body: "I started by understanding the workflows, exploring different workspace models, and prototyping the strongest ideas.",
        bodyOneLine: true,
        cardBuild: true,
        cards: [
          { img: IMG + "WF-Design-Expolration2.webp", focusTop: true, title: "01 · UNDERSTAND", text: "Existing workflows + user interviews + workshop" },
          { img: IMG + "WF-competitive-research.webp", title: "02 · EXPLORE", text: "Industry design patterns" },
          { video: "../assets/videos/WF-direction3-problema", contain: true, title: "03 · PROTOTYPE", text: "Test ideas + align with the team" }
        ],
        notes: "Given the constraints, I focused on three things. First, exploring different ways to simplify navigation. Second, learning from how other complex products handle dense workflows. And third, validating early by prototyping and aligning with PM, EM, and engineering on what we could actually ship."
      },
      /* 10b — The 3-panel direction (Problem A) */
      {
        layout: "cols",
        titleSm: true,
        titleFull: true,
        midAlign: true,
        bigMedia: true,
        h: "I restructured the workspace around how people work.",
        colTemplate: "1fr",
        cols: [
          { img: IMG + "WF-exploration3.png", seq: [IMG + "WF-exploration3-2.png", IMG + "WF-exploration3-3.png", IMG + "WF-exploration3-4.png", IMG + "WF-exploration3-5.png"], bg: "#F1EFEB" }
        ],
        notes: "I brought the two solutions together in one 3-panel workspace. Here's how it solves Problem A, the workspace structure becomes a feature panel."
      },
      /* 06 — Problem B */
      {
        layout: "cols",
        eyebrow: "PROBLEM B · NAVIGATION WITHIN THE PAGE",
        titleSm: true,
        titleFull: true,
        midAlign: true,
        bigMedia: true,
        h: "Users had to drill through layers to reach the block they needed.",
        colTemplate: "1fr",
        cols: [
          { videoPlain: "../assets/videos/wf-problem2", bg: "#F1EFEB" }
        ],
        notes: "The second problem was navigating deep hierarchies, and this was the one users complained about the most. To reach a block eight levels down, you'd open eight drawers, then close them one by one to get back out. It felt like being trapped in layers."
      },
      /* 06a-hmw — Solving Problem B (dark statement) */
      {
        layout: "statement",
        bg: "#141414",
        tag: "SOLVING PROBLEM B · NESTED NAVIGATION",
        plainTag: true,
        full: true,
        q: "How might we make that page hierarchy easier to navigate?",
        subLabel: "TECHNICAL CONSTRAINT",
        sub: "We couldn't make major changes to the backend or rebuild the underlying platform architecture.",
        subBig: true,
        revealSub: true,
        notes: ""
      },
      /* 11 — The discovery (Block Tree foundation) */
      {
        layout: "toggle",
        eyebrow: "THE EXISTING FOUNDATION",
        h: "We already had the page hierarchy. The problem was how users navigated it.",
        body: "Block Tree already mapped the page hierarchy. I saw an opportunity to turn it into something users could navigate with.",
        img: IMG + "Wayfair-Block-tree-presentation.png",
        img2: IMG + "Wayfair-Block-tree-presentation2.png",
        dissolve: true,
        mediaBg: "#F1EFEB",
        notes: "We already had the foundation. Block Tree already mapped the page hierarchy, I saw an opportunity to turn it into something users could actually navigate with."
      },
      /* 11b — Reframed Block Tree (mini tree) */
      {
        layout: "toggle",
        eyebrow: "GETTING BUY-IN",
        h: "I brought the two solutions together in one 3-panel workspace.",
        img: IMG + "WF-Blocktree-Minitree-Presentation.png",
        img2: IMG + "WF-Blocktree-Minitree-Presentation2.png",
        mediaBg: "#F1EFEB",
        bgFull: true,
        notes: "I reframed Block Tree as a lightweight navigation tool."
      },
      /* 11c — The hierarchy needed more (mini → final) */
      {
        layout: "toggle",
        titleSm: true,
        titleFull: true,
        eyebrow: "DESIGN ITERATION",
        h: "I refined the Mini Tree to make the hierarchy easier to scan and navigate.",
        img: IMG + "WF-Minitreetofinal-Presentation.png",
        notes: "The hierarchy needed more than just block names."
      },
      /* 11d — The hierarchy needed more (design details) */
      {
        layout: "toggle",
        eyebrow: "DESIGN SOLUTION",
        h: "I designed the hierarchy around how different teams work.",
        img: IMG + "WF-Blocktree-design-details.png",
        sequence: [
          IMG + "WF-Blocktree-design-details1.png",
          IMG + "WF-Blocktree-design-details3.png",
          IMG + "WF-Blocktree-design-details4.png"
        ],
        mediaCover: true,
        notes: "The hierarchy needed more than just block names, here are the design details."
      },
      /* 13 — Drawer design tradeoff */
      {
        layout: "toggle",
        eyebrow: "TECHNICAL CONSTRAINT",
        h: "The Drawer was deeply embedded in the platform.",
        img: IMG + "WF-multiple_layers png.png",
        mediaBg: "#EFEDE8",
        bgFull: true,
        notes: "The drawer was a real design tradeoff. We couldn't remove it, since we still needed navigation depth. So instead of removing it, I changed how it felt, so it no longer felt like being trapped in stacked layers."
      },
      /* 15 — Interaction detail (horizontal-scroll drawer) */
      {
        layout: "figure",
        realMedia: true,
        eyebrow: "DESIGN TRADE-OFF",
        h: "So I changed the interaction, not the architecture.",
        tightMedia: true,
        imgSeq: [
          IMG + "WF-Drawer.png",
          IMG + "WF-Drawer1.png",
          IMG + "WF-Drawer2.png",
          IMG + "WF-Drawer3.png"
        ],
        notes: "A closer look at the drawer interaction, click through the sequence to see how it behaves step by step."
      },
      /* 16 — Section divider: The solution */
      {
        layout: "divider",
        bg: "#141414",
        h: "The solution",
        notes: "So that brings us to the solution."
      },
      /* 18 — Solution A (cycle back to Problem A) */
      {
        layout: "cols",
        titleSm: true,
        titleFull: true,
        bigMedia: true,
        eyebrow: "SOLUTION → PROBLEM A · WORKSPACE STRUCTURE",
        h: "Gave different workflows a clearer home.",
        colTemplate: "1fr",
        cols: [
          { videoPlain: "../assets/videos/wf-solution1", bg: "#F1EFEB" }
        ],
        notes: ""
      },
      /* 19 — Solution B (cycle back to Problem B) */
      {
        layout: "cols",
        titleSm: true,
        titleFull: true,
        bigMedia: true,
        eyebrow: "SOLUTION → PROBLEM B · NESTED NAVIGATION",
        h: "Made deep hierarchies easier to navigate.",
        colTemplate: "1fr",
        cols: [
          { videoPlain: "../assets/videos/wf-solution2", bg: "#F1EFEB" }
        ],
        notes: ""
      },
      /* Three core jobs (media + columns) — moved after Solution B */
      {
        layout: "mediacols",
        img: IMG + "WF-IA.webp",
        cols: [
          { t: "Left: Features" },
          { t: "Center: Main work" },
          { t: "Right: Preview" }
        ],
        notes: ""
      },
      /* 20 — Shipped (impact) */
      {
        layout: "mediacols",
        eyebrow: "SHIPPED MVP + POST MVP",
        titleSm: true,
        titleFull: true,
        bigImg: true,
        mediaInset: true,
        h: `Post-launch satisfaction increased by <span style="font-weight:600">8.6 points</span>, from <span style="color:#D80027">59.4</span> to <span style="color:#2E9E5B">68.0</span>.`,
        img: IMG + "WF-user-feedback.png",
        cols: [],
        notes: ""
      },
      /* 18b — Business impact (two big stats) */
      {
        layout: "impact",
        eyebrow: "BUSINESS IMPACT",
        h: "The redesign created more capacity for higher-value work.",
        cards: [
          { num: "110K+", unit: "HOURS / YEAR", lead: "Modeled time saved across Block Builder workflows", sub: "80% less time spent navigating" },
          { num: "+$10M", unit: "/ YEAR", lead: "Incremental gross revenue opportunity", sub: "More capacity to create and launch customer-facing experiences" }
        ],
        notes: ""
      },
      /* 19 — Takeaways */
      {
        layout: "threeup",
        h: "What I took away",
        cards: [
          { step: "01", title: "Don't always add more", text: "Sometimes the better solution is rethinking what already exists." },
          { step: "02", title: "Constraints shape better design", text: "Technical constraints pushed us toward a simpler direction." },
          { step: "03", title: "Design for what's next", text: "The workspace needed to support future features, not just today's." }
        ],
        notes: "Three things I took away. Don't always add more, sometimes the better move is rethinking what already exists. Constraints can shape better design, the technical limits actually pushed us somewhere simpler. And design for what's next, the workspace had to hold future features, not just today's."
      },
      /* Thank you */
      {
        layout: "divider",
        h: "Thank you.",
        notes: ""
      },
      /* Appendix */
      {
        layout: "divider",
        h: "Appendix",
        notes: "Appendix, supporting detail if there's time or questions."
      },
      /* 10a — Three design directions */
      {
        layout: "matrix3",
        titleSm: true,
        titleFull: true,
        h: "I explored three directions, each with a different trade-off.",
        dirs: [
          { label: "Direction 1", name: "Dashboard", a: true, b: false, img: IMG + "WF-Design-Expolration2.webp", tradeoff: "Added platform complexity" },
          { label: "Direction 2", name: "Add a menu for navigation", a: false, b: true, img: IMG + "WF-exploration2.png", tradeoff: "Improved navigation without changing the workspace structure" },
          { label: "Direction 3", name: "3 Panel", a: true, b: "partial", img: IMG + "WF-exploration3.png", tradeoff: "Better structure, hierarchy still needed refinement" }
        ],
        notes: "I explored three directions. Direction 1 solved Problem B but not A. Direction 2 solved Problem A but not B. Direction 3 solved both, but the real question was the technical part: how to do it without rebuilding the platform."
      },
      /* Appendix — Flexible panel architecture (click to switch layout) */
      {
        layout: "toggle",
        h: "Flexible panel architecture (3 panels + AI agent)",
        img: IMG + "WF-flexible-panel1.png",
        img2: IMG + "WF-flexible-panel2.png",
        notes: ""
      },
      /* Appendix — A workspace built around how people work (Before/After) */
      {
        layout: "compare2",
        big: true,
        eyebrow: "THE SOLUTION",
        h: "A workspace built around how people work",
        left: { label: "Before", img: IMG + "WF-old-bb.webp", toggle: { img: IMG + "WF-Old-IA.png" } },
        right: { label: "After", img: IMG + "WF-IA.webp", toggle: { videoPlain: "../assets/videos/wf-new-ia" } },
        notes: ""
      },
      /* Appendix — Validation (moved here, after the appendix section) */
      {
        layout: "cols",
        titleSm: true,
        titleFull: true,
        midAlign: true,
        bigMedia: true,
        h: "Then, I validated the direction with users and stakeholders.",
        colTemplate: "1fr",
        cols: [
          { videoPlain: "../assets/videos/WF-direction3-problemb", bg: "#F1EFEB", tag: "Prototype validation", from: "Figma Make", to: "10 users + stakeholders" }
        ],
        notes: "And here's how it solves Problem B, the deep page hierarchy becomes menu / hierarchy navigation."
      }
    ]
  },

  blocky: {
    id: "blocky",
    kicker: "Blocky · AI Agent Redesign",
    name: "Reimagining Blocky's AI Agent",
    meta: "AI agent UX · interaction model · prototype in code",
    thumb: IMG + "Blocky.png",
    slides: [
      /* 01 — Title */
      {
        layout: "hero",
        h: "Beyond chat: Reimagining Blocky's AI agent experience",
        mediaBg: "rgb(94, 93, 179)",
        video: "../assets/videos/blocky-solution",
        meta: [
          { label: "Role", value: "Lead Product Designer" },
          { label: "Team", value: "Content Platform" },
          { label: "Year", value: "2026" },
          { label: "Collaboration", value: "1 PM, 3 Engineers, 1 EM" }
        ],
        notes: "This is Blocky, Wayfair's internal AI agent inside Block Builder. I led a redesign of its UI and interaction model."
      },
      /* 01b — What is Blocky */
      {
        layout: "split",
        titleSm: true,
        eyebrow: "WHAT IS BLOCKY",
        h: "An internal AI agent that helps Wayfair teams create and manage content through natural language.",
        realMedia: true,
        wideMedia: true,
        contain: true,
        tallMedia: true,
        mediaBg: "#F1EFEB",
        img: IMG + "what-is-blocky.png",
        caption: "Blocky entry point and chat interface",
        notes: "Blocky is Wayfair's internal AI agent inside Block Builder, helping teams create and manage content through natural language instead of navigating the platform step by step."
      },
      /* 02 — Problem + survey evidence (merged) */
      {
        layout: "stat3",
        titleSm: true,
        cardBuild: true,
        eyebrow: "PROBLEM",
        h: "Blocky was powerful, but users didn’t know where to start.",
        hDim: "but users didn’t know where to start.",
        stats: [
          { num: "20+", desc: "workflows Blocky could run: create, edit, move blocks, set up A/B tests, and more" },
          { num: "#3", desc: "most important feature in Block Builder" },
          { num: "22%", desc: "of users weren’t using Blocky", red: true }
        ],
        quotesOverlay: [
          { t: "“I haven’t had time to learn it.”" },
          { t: "“I’m not sure what it can do.”" }
        ],
        notes: "Blocky was already valuable, it ranked as the #3 most important feature in Block Builder. But a meaningful group of users still weren't using it, so we asked why. The survey answers were consistent: people didn't know what they could ask, or what Blocky could even do."
      },
      /* 04 — The real problem (annotated old design) */
      {
        layout: "figlist",
        figSide: true,
        realMedia: true,
        h: "The chat-first experience gave users little to start with.",
        titleSm: true,
        mediaBg: "var(--surface)",
        points: [
          "Not built to scale",
          "Poor discoverability",
          "Limited guidance & feedback",
          "Too many actions"
        ],
        img: IMG + "old-blocky-design-presentation2.png",
        notes: "The problem wasn't simply that Blocky needed a better UI. The experience was built around open-ended chat, which didn't scale with Blocky's growing capabilities, made it hard to discover what Blocky could do, and gave users little guidance or feedback. This breaks down the specific issues in the old design: not built to scale, poor discoverability, limited guidance and feedback, and too many competing actions."
      },
      /* 05 — Opportunity: one thing, three levels */
      {
        layout: "threeup",
        cardBuild: true,
        h: "One opportunity, three levels",
        cards: [
          { step: "01", title: "🔍 Discover", text: "Help users understand what Blocky can do and discover new capabilities." },
          { step: "02", title: "🚀 Get started", text: "Help new users know where to begin without having to learn how to prompt from scratch." },
          { step: "03", title: "📈 Scale", text: "A room that grows as Blocky gains more capabilities." }
        ],
        notes: "Blocky was meant to become a much bigger entry point for AI workflows. So the opportunity had three levels: discover, get started, and scale, the same opportunity at increasing depth."
      },
      /* 07a — Level 01: Discover */
      { layout: "divider", h: "Discover", notes: "" },
      /* 07a-i — Discovery: making capabilities visible */
      {
        layout: "figure",
        realMedia: true,
        contain: true,
        eyebrow: "DISCOVERY",
        titleSm: true,
        h: "Making Blocky’s capabilities visible",
        mediaBg: "#F1EFEB",
        imgSeq: [
          IMG + "Blocky-discovery-exploration.png",
          IMG + "Blocky-discovery-exploration1.png",
          IMG + "Blocky-discovery-exploration2.png"
        ],
        img: IMG + "Blocky-discovery-exploration.png",
        notes: "I explored several directions for surfacing Blocky's capabilities, clicking steps through each one."
      },
      /* 07a-ii — Discovery (final direction) */
      {
        layout: "figure",
        realMedia: true,
        fullWidth: true,
        eyebrow: "DISCOVERY",
        titleSm: true,
        h: "A simpler way to discover what Blocky can do",
        img: IMG + "Blocky-discovery-exploration-final.png",
        imgSeq: [
          IMG + "Blocky-discovery-exploration-final.png",
          IMG + "Blocky-discovery-exploration-final1.png",
          IMG + "Blocky-discovery-exploration-final2.png",
          IMG + "Blocky-discovery-exploration-final3.png",
          IMG + "Blocky-discovery-exploration-final4.png",
          IMG + "Blocky-discovery-exploration-final5.png"
        ],
        notes: "Clicking steps through each refinement of the discovery direction."
      },
      /* 13 — Dark mode */
      {
        layout: "split",
        realMedia: true,
        contain: true,
        wideMedia: true,
        titleSm: true,
        h: "Dark Mode",
        body: "Engineering-heavy teams often work in dark mode, so I designed Blocky's colors, surfaces, and states to feel just as clear and intentional in dark mode.",
        img: IMG + "blocky-dark-mode.png",
        notes: "Engineering-heavy teams often work in dark mode, so I designed Blocky's colors, surfaces, and states to feel just as clear and intentional in dark mode."
      },
      /* 07b — Level 02: Get started */
      { layout: "divider", h: "Get started", notes: "" },
      /* 07a-iii — Get started: too much back and forth */
      {
        layout: "figure",
        realMedia: true,
        contain: true,
        eyebrow: "OLD DESIGN",
        titleSm: true,
        h: "A simple task required too much back and forth",
        mediaBg: "#F1EFEB",
        img: IMG + "blokcy-create-new-block-old-flow.png",
        notes: ""
      },
      /* 08 — Exploration: wizard flow */
      {
        layout: "figure",
        realMedia: true,
        contain: true,
        eyebrow: "PROPOSED",
        titleSm: true,
        h: "First idea: a guided wizard flow",
        mediaBg: "#F1EFEB",
        img: IMG + "blokcy-wizard-flow.png",
        notes: "The first direction was a guided wizard flow that fills in missing context. It reduced back-and-forth, but a rigid wizard could make users dependent on the UI instead of understanding the agent, and it still didn't answer what Blocky could do."
      },
      /* 08b — Wizard: faster but didn't teach prompting */
      {
        layout: "split",
        eyebrow: "THE GAP",
        titleSm: true,
        h: "The wizard made tasks faster, but didn’t teach users how to prompt",
        videoPlain: "../assets/videos/blocky-wizard-flow",
        mediaBg: "#F1EFEB",
        wideMedia: true,
        contain: true,
        tallMedia: true,
        videoClip: "4px 0 20px 0",
        notes: ""
      },
      /* 09 — Pivot: show, don't tell (shaping the direction) */
      {
        layout: "split",
        realMedia: true,
        contain: true,
        tallMedia: true,
        eyebrow: "THE SHIFT",
        h: "I shifted from guiding tasks to teaching by example",
        titleSm: true,
        mediaBg: "#F1EFEB",
        img: IMG + "blokcy-template-design.png",
        imgSwap: IMG + "Blokcy-Create-new-block-template.png",
        notes: "So I moved toward a more flexible idea: teaching by example. Structured entry points make Blocky easier to scale, more discoverable, and clearer to work with, while reducing cognitive load."
      },
      /* 07c — Level 03: Scale */
      { layout: "divider", h: "Scale", notes: "" },
      /* 07c-i — Scale: making room for more capabilities */
      {
        layout: "figure",
        realMedia: true,
        contain: true,
        eyebrow: "SCALE",
        titleSm: true,
        h: "Making room for more capabilities",
        mediaBg: "#F1EFEB",
        revealSwap: true,
        imgOld: IMG + "Blocky-shapping-direction.png",
        img: IMG + "Blocky-shapping-direction2.png",
        notes: ""
      },
      /* 10c — Final solution (video) */
      {
        layout: "cols",
        titleSm: true,
        titleFull: true,
        midAlign: true,
        bigMedia: true,
        h: "The final solution",
        colTemplate: "1fr",
        cols: [
          { videoPlain: "../assets/videos/blocky-solution", bg: "#F1EFEB", controls: true }
        ],
        notes: ""
      },
      /* 10b — Building Blocky's visual language (bento, 3 images to add) */
      {
        layout: "bento",
        titleSm: true,
        h: "Building Blocky's visual language",
        body: "Purple, subtle motion, and expressive details give the AI agent a distinct identity within Block Builder.",
        media: [],
        notes: "The visual language uses purple, subtle motion, and expressive details to give Blocky a distinct identity within Block Builder."
      },
      /* 12 — Personality (visual hero) */
      {
        layout: "figure",
        realMedia: true,
        contain: true,
        h: "Giving Blocky a personality",
        mediaBg: "#F8F7F4",
        img: IMG + "Blocky-icon.png",
        notes: "I wanted Blocky to feel like more than a generic chatbot. The visual language uses purple, gradients, highlights, and expressive states, with the Blocky icon as the face of the agent, while still fitting inside the product."
      },
      /* 15 — Takeaways & learnings */
      {
        layout: "twoup",
        h: "Takeaways & learnings",
        cols: [
          {
            t: "Takeaways",
            list: [
              "Discoverability was the real problem. Surfacing what Blocky could do moved adoption more than new features.",
              "Structured entry points made a growing agent easier to understand and to scale.",
              "Prototyping in Cursor + Claude Code let me test real interactions and align stakeholders early."
            ]
          },
          {
            t: "Learnings",
            list: [
              "For an AI agent, the interaction model matters as much as the model. Teach users what to ask.",
              "Design for where the product is heading: an interface that scales as capabilities grow.",
              "Small, expressive personality choices build trust without feeling unprofessional."
            ]
          }
        ],
        notes: "To close: the biggest takeaway was that discoverability, not capability, was the real problem. And the main learning, for an AI agent, the interaction model matters as much as the underlying model."
      },
      /* Thank you */
      {
        layout: "divider",
        h: "Thank you.",
        notes: ""
      }
    ]
  }
};

/* ---------- COMBINE THE TWO PROJECTS INTO ONE DECK ----------
   Block Builder (core) slides first, then Blocky slides. We capture the core length
   BEFORE merging so the note-migration can offset the Blocky notes onto core keys. */
const MERGE_CORE_LEN = DECKS.core.slides.length;
DECKS.core.slides = DECKS.core.slides.concat(DECKS.blocky.slides);
delete DECKS.blocky;

/* ---------- FIGMA INTERVIEW — personal intro (separate deck, own notes namespace "figma") ----------
   ~3 min spoken, 5 slides, one idea each. Visual support only — Katherine speaks.
   [FILL IN] / [CONFIRM] placeholders stay visible as gray dashed boxes until she supplies them. */
DECKS.figma = {
  id: "figma",
  kicker: "Figma · Product Builder, AI Insights",
  name: "Intro · Katherine",
  meta: "Personal introduction · ~3 min · 5 slides",
  thumb: IMG + "WF-New-IA-1.png",
  slides: [
    /* 01 — Title (~15s) */
    {
      layout: "titlehero",
      counter: "01 / 29",
      id: "fg1",
      noHeader: true,
      name: "Katherine Swei",
      sub: "I build tools for internal teams and design AI experiences for shoppers.",
      greet: "Hello Noam \u{1F44B}",
      notes: "~15s · name + what I build · land \"tools for internal teams + AI experiences for shoppers\" · warm, short · \"Hello Noam\" greeting top-left, cursor by the name."
    },
    /* 03 — Experience (interactive: click a row to swap the image) */
    {
      layout: "threeup",
      counter: "03 / 29",
      id: "fgExp",
      section: "about me",
      realMedia: true,
      eyebrow: "Experience",
      h: "From building internal tools to designing AI experiences",
      cards: [
        { img: IMG + "UW-Capstone-Expo.webp", focusTop: true, step: "UC Berkeley & UW", title: "Research background", points: [
          { emoji: "🔬", text: "Cognitive science and a master’s in HCI, where I learned qualitative and quantitative research methods." }
        ] },
        { img: IMG + "Block-Builder-UI.webp", focusTop: true, frame: true, frameBg: "#8A47C4", step: "Wayfair", title: "Internal Platforms & AI Agent", points: [
          { emoji: "🚀", text: "Led an internal platform redesign and shipped 20+ features." },
          { emoji: "🤖", text: "Streamlined workflows and designed for broader AI agent adoption." }
        ] },
        { img: IMG + "WF-Shop-with-AI.webp", focusTop: true, frame: true, frameBare: true, frameBg: "#5E5DB3", step: "Wayfair", title: "Conversational Search AI", points: [
          { emoji: "🛍️", text: "Lead design for Shop with AI, working with a cross-functional team." },
          { emoji: "🧪", text: "Prototype in code and evaluate AI quality to improve the shopping experience." }
        ] }
      ],
      notes: "Experience, as three columns · UC Berkeley (Cognitive Science) → UW (HCDE) · Wayfair Internal Platforms (Block Builder redesign) · Wayfair Discovery & Conversational Search AI."
    },
    /* 05 — What I've built with AI (3-up cards) */
    {
      layout: "threeup",
      counter: "05 / 29",
      id: "fg2",
      section: "about me",
      realMedia: true,
      eyebrow: "Cross-functional collaboration with AI",
      h: `Helping teams prototype faster and keep design quality high`,
      cards: [
        { img: IMG + "wf-ai-evals.webp", focusTopLeft: true, pad: "16px 16px 0", mediaBg: "#F4F4F5", step: "Wayfair", title: "AI Eval workflow", points: [
          { emoji: "🔍", text: "Check AI response and design quality" },
          { emoji: "🎯", text: "Speed up design QA" }
        ] },
        { img: IMG + "wf-ds-skill.webp?v=2", focusTopLeft: true, pad: "16px 16px 0", mediaBg: "#F4F4F5", step: "Wayfair", title: "Reusable design system skills plugin", points: [
          { emoji: "👥", text: "Built for 500+ PMs, engineers, and designers" },
          { emoji: "🎨", text: "Keeps prototypes on brand" }
        ] },
        { img: IMG + "figma-make-ios-poster.webp?v=2", focusTopLeft: true, pad: "16px 16px 0", mediaBg: "#F4F4F5", step: "Wayfair", title: "Coded prototype", points: [
          { emoji: "📱", text: "Wayfair's first iOS template in Figma Make" },
          { emoji: "⏱️", text: "Helps designers prototype faster" }
        ] }
      ],
      notes: "Shared practices for building with AI · Agentic AI evaluation (evaluate AI responses with data scientists, pinpoint gaps in the shopping experience) · Design system skill (package Wayfair's design tokens in a skill, give teammates a reusable way to prototype) · Vision prototyping (build working prototypes in code, help the team decide what to pursue)."
    },
    /* 06 — Side projects (2-up cards) */
    {
      layout: "threeup",
      counter: "06 / 29",
      id: "fgSideProjects",
      section: "about me",
      realMedia: true,
      wideMedia: true,
      eyebrow: "Side projects",
      h: `From idea to launch with AI`,
      cards: [
        { img: IMG + "EasySpotlight-plugin.webp", step: "Figma plugin", title: "EasySpotlight", text: "A Figma plugin that dims the canvas and spotlights the selected layer, so one element stands out for focused reviews and walkthroughs." },
        { imgs: [IMG + "coffee-bags.webp", IMG + "coffee-map.webp"], mediaBg: "linear-gradient(145deg, #4A362B 0%, #3A2920 55%, #2C1F18 100%)", step: "Mobile web", title: "Coffee Bag Collection", text: "A mobile web app to log the coffee bags you've collected, save where you bought each one, and track your coffee journey over time." }
      ],
      notes: "Side projects · EasySpotlight (Figma plugin that spotlights a selected layer) · Coffee Bag Collection (mobile web app to log coffee bags, where you bought them, and your coffee journey)."
    },
    /* Project 1 — section cover */
    {
      layout: "overview",
      id: "fgProject1Cover",
      bgLight: "var(--indigo-50)",
      tag: "Project 1",
      h: `Internal CMS Project Overview`,
      steps: ["Context & challenge", "Research findings", "Design solution", "Buy-in & launch", "Impact"],
      notes: "Section cover · opens Project 1 — the internal CMS (Block Builder) redesign overview · bottom row previews the five phases of the walkthrough."
    },
    /* ===== PROJECT OVERVIEW — Block Builder redesign walkthrough (same design language, placeholder images) ===== */
    /* 06 — Project title / cover */
    {
      layout: "projectcover",
      counter: "06 / 29",
      id: "fg6",
      h: `Largest UI overhaul of Wayfair’s internal CMS to integrate AI into teams’ existing workflows`,
      kicker: "Design-initiated project",
      body: `I started this project after seeing where teams got stuck. As the solo designer, I shaped the product direction and led research, user testing, design, team buy-in, and launch.`,
      mediaBg: "#9743AF",
      img: IMG + "WF-Blocky-Agent-Full.webp",
      notes: "Project title card · internal content platform redesign · design-led · impact figures are placeholders, confirm before presenting · opens the walkthrough."
    },
    /* 09b — Context: what Block Builder is (click to reveal → Wayfair.com) */
    {
      layout: "framepair",
      counter: "07 / 29",
      id: "fgCmsContext",
      section: "Wayfair Internal platform",
      h: `Block Builder is an internal CMS used by 7 job roles across 50+ teams,`,
      sub: "powering 95% of storefront traffic across Wayfair.com.",
      frames: [
        { img: IMG + "Block-Builder-UI.webp", url: "block-builder.wayfair.com", bg: "#F4F4F5" },
        { img: IMG + "wayfair.webp", url: "wayfair.com", bg: "#F4F4F5" }
      ],
      notes: "Context · Block Builder = internal CMS · 7 job roles · 50+ teams · powers ~95% of storefront traffic (CONFIRM) · left: the Block Builder editor → right: what it produces on Wayfair.com."
    },
    /* 10c — The why (stats) */
    {
      layout: "statssplit",
      counter: "08 / 29",
      id: "fgWhy",
      section: "Wayfair Internal platform",
      eyebrow: "Work at scale",
      eyebrowInBody: true,
      topLabel: true,
      h: `Page creation was a major time investment`,
      body: `A single page could include up to 30 blocks, such as banners and product carousels. Teams had to add and configure those blocks, including ones nested inside others.`,
      stats: [
        { num: "500+", label: "Admin users", bg: "#E8EEFB" },
        { num: "1k+", label: "Pages built", sub: "Per year", bg: "#FBF3DC" },
        { num: "124K", label: "Blocks created", sub: "In 2025", bg: "#F6E7DC" },
        { num: "~68", label: "Flex page creation", sub: "Hours on average", bg: "#F9DEDE" }
      ],
      notes: "CONFIRM figures before presenting, 500+ admin users · 1k+ pages built per year · 124K blocks created in 2025 · ~68 hours average to create a flex page."
    },
    /* The challenge — framing question (centered, light-gray section) */
    {
      layout: "challenge",
      id: "fgProblemStatement",
      bgLight: "var(--indigo-50)",
      tag: "The challenge",
      h: `How could we help Wayfair teams spend less time building pages?`,
      notes: "The challenge · framing question for the internal platform redesign · centered headline with a 'The challenge' chip above."
    },
    /* 08b — Original AI agent: low adoption + high drop-off */
    {
      layout: "impactsplit",
      counter: "09 / 29",
      id: "fgOldAgent",
      section: "Wayfair Internal platform",
      eyebrow: "After launch",
      statsBottom: true,
      bleed: true,
      h: `Low AI adoption and high drop-off`,
      media: { img: IMG + "WF-Blocky-Old.webp", bg: "#F4F4F5", cap: "Original AI agent interface", crop: "tr" },
      metrics: [
        { num: "10.7%", red: true, label: "of active users used the AI agent" },
        { num: "50–67%", red: true, label: "Drop-off in the add-block flow within three months" }
      ],
      notes: "The original AI agent · only 10.7% of active users used it · 50–67% dropped off in the AI add-block flow within three months · motivates the redesign."
    },
    /* User feedback (chat bubbles) — moved under After launch */
    {
      layout: "mediasplit",
      counter: "09 / 29",
      id: "fgUserFeedback",
      section: "Wayfair Internal platform",
      eyebrow: "User feedback",
      eyebrowInBody: true,
      h: `I kept hearing users say the platform was hard to use`,
      body: `In Slack and weekly meetings, users across different roles described different problems.`,
      media: { img: IMG + "wf-slack-feedback.svg?v=4", contain: true, bg: "#EDEDED", note: "Paraphrased from user feedback. Names are pseudonyms." },
      notes: "User feedback · paraphrased quotes (pseudonyms) from weekly user meetings and Slack · recurring friction: can't find Create New Block, drawers overload, draft child blocks not showing, test variation not previewing, duplicate scrollbars, wanting to compare child blocks side by side."
    },
    /* 10e — User research (workshops / audits) — add images */
    {
      layout: "bentosplit",
      counter: "10 / 29",
      id: "fgResearch",
      section: "Wayfair Internal platform",
      eyebrow: "Discovery",
      eyebrowInBody: true,
      h: `Understanding how teams built pages with and without AI`,
      chipsImg: IMG + "wf-role-chips-2line.svg?v=2",
      chipsWide: true,
      flow: [
        { emoji: "👩🏻‍💼", label: "Manual editing", text: "I used workshops, workflow audits, and card sorting to see where teams got stuck building pages by hand." },
        { icon: IMG + "blocky-ai.png", label: "AI-assisted editing", text: "I interviewed AI agent users to learn when they asked for help, where they got stuck, and why they dropped off." }
      ],
      cards: [
        { img: IMG + "WF-Research-Workshop1.webp?v=1" },
        { img: IMG + "WF-Research-Workshop2.webp?v=1" }
      ],
      notes: "User research · bento layout, left tall card, two stacked cards right · swap in photos/screens of workshops, workflow audits, card sorting, interviews · vertical role chips in the left column."
    },
    /* 11b — The problem: old layout interrupted the edit/check loop */
    {
      layout: "problemflow",
      counter: "12 / 29",
      id: "fgProblemFlow",
      section: "Wayfair Internal platform",
      eyebrow: "Research findings · Manual workflow",
      eyebrowInBody: true,
      eyebrowEmoji: "👩🏻‍💼",
      h: `Editing was already hard to navigate before AI`,
      sub: `Example: Adding a banner block to a new page`,
      cols: [
        { video: "../assets/videos/wf-problem1.webm", pos: "top right", step: "edit", branch: "edit-a", e: "↕️", title: "Excessive scrolling", cap: "Users spent time scrolling back to find the settings they needed." },
        { video: "../assets/videos/wf-problem2.webm", pos: "top right", zoom: 1.0, step: "edit", branch: "edit-b", e: "📦", title: "Nested drawers", cap: "Users had to open several drawers to reach a nested block." },
        { pair: true, imgs: [IMG + "wf-review-change-1.svg?v=2", IMG + "wf-review-change-2.svg?v=2"], step: "review", e: "🔄", title: "Repeated tab switching", cap: "Users switched tabs to check changes, then switched back to keep editing." }
      ],
      notes: "The problem · the old single-panel layout interrupted the edit→check loop · (1) scroll back to find settings, (2) open nested drawers one by one, (3) toggle Details↔Preview to review · journey: Start → While editing → Review changes → Publish · click a video to play it."
    },
    /* 11c — The problem: AI-assisted workflow (placeholder duplicate) */
    {
      layout: "problemflow",
      counter: "12 / 29",
      id: "fgAIProblemFlow",
      section: "Wayfair Internal platform",
      eyebrow: "Research findings · AI-assisted workflow",
      eyebrowInBody: true,
      eyebrowIcon: IMG + "blocky-ai.png",
      h: `AI assistance made editing even harder`,
      sub: `Example: Adding a banner block to a new page`,
      cols: [
        { step: "edit", branch: "edit-a", e: "🔍", title: "AI agent button is hard to find", img: IMG + "wf-blocky-floating-button.webp?v=5", pos: "left bottom", cap: "Blocky's small floating button was easy to miss in the bottom-left corner." },
        { step: "edit", branch: "edit-b", e: "🚫", title: "Features become unavailable", img: IMG + "wf-blocky-open.webp?v=1", cap: "While Blocky was open, users couldn't access other features." },
        { step: "review", e: "🔄", title: "Repeated drawer toggling", imgs: [IMG + "wf-blocky-open.webp?v=1", IMG + "wf-blocky-close.webp?v=4"], auto: true, cap: "Users closed Blocky to check Preview, then reopened it to keep editing." }
      ],
      notes: "The problem (AI-assisted workflow) · placeholder slide · swap in screens/videos of the AI agent flow and write the real captions before presenting."
    },
    /* 11d — Research takeaway: both workflows converge on the same preview check */
    {
      layout: "converge",
      counter: "13 / 29",
      id: "fgConverge",
      section: "Wayfair Internal platform",
      eyebrow: "Research takeaway",
      eyebrowInBody: true,
      h: `Both workflows made it hard to see what changed`,
      sub: `Example: Adding a banner block to a new page`,
      branches: [
        { emoji: "👩🏻‍💼", chip: "Manual", label: "Switch from Details to Preview" },
        { icon: IMG + "blocky-ai.png", chip: "AI-assisted", label: "Close the Blocky drawer" }
      ],
      img: IMG + "wf-review-change-frame.svg?v=2",
      frame: true,
      mediaBg: "#FFFFFF",
      notes: "Research takeaway · both the manual and AI-assisted workflows forced users to leave what they were doing to check changes, manual: switch from Details to Preview · AI-assisted: close the Blocky drawer · both converge on the shared Block Preview."
    },
    /* 13b — Three-panel design 1: dedicated Preview */
    {
      layout: "afterdesign",
      counter: "14 / 29",
      id: "fgAfterPreview",
      section: "Wayfair Internal platform",
      eyebrow: "Three-panel design",
      h: `Preview stays visible in both workflows`,
      branches: [
        { emoji: "👩🏻‍💼", chip: "Manual workflow" },
        { icon: IMG + "blocky-ai.png", chip: "AI-assisted workflow" }
      ],
      img: IMG + "wf-after-preview.webp?v=6",
      img2: IMG + "wf-after-preview-closed.webp?v=1",
      afterLabel: "After · 3-panel layout",
      beforeLabel: "Before · Shared right panel",
      beforePain: "The preview was out of sight while editing.",
      caps: [
        "Users switched tabs to see the preview.",
        "Users closed Blocky to see the preview."
      ],
      notes: "Three-panel design (1): the Preview now has its own dedicated panel on the right, so it stays visible in both the manual and AI-assisted workflows · before, users had to switch tabs (manual) or close Blocky (AI-assisted) just to see their changes."
    },
    /* 13c — Three-panel design 2: shared left panel */
    {
      layout: "afterdesign",
      counter: "14 / 29",
      id: "fgAfterFeatures",
      section: "Wayfair Internal platform",
      eyebrow: "Three-panel design",
      h: `Details and Blocky share the left panel`,
      branches: [
        { emoji: "👩🏻‍💼", chip: "Manual workflow" },
        { icon: IMG + "blocky-ai.png", chip: "AI-assisted workflow" }
      ],
      img: IMG + "wf-after-features.webp?v=6",
      imgs: [IMG + "wf-after-features.webp?v=6", IMG + "wf-after-features-closed.webp?v=2", IMG + "wf-after-all-closed.webp?v=1"],
      afterLabel: "After · 3-panel layout",
      beforeLabel: "Before · Shared right panel",
      beforePain: "Tools and features were hard to reach.",
      caps: [
        "Users scrolled and opened nested drawers to reach tools.",
        "The Blocky drawer blocked access to other features."
      ],
      notes: "Three-panel design (2): Details (manual) and Blocky (AI-assisted) now share the same left panel, so the center editor and right preview stay put · before, reaching tools meant nested drawers (manual) and the Blocky drawer covered other features (AI-assisted)."
    },
    /* 16b — Proposed layout (duplicate of Project overview, new title) */
    {
      layout: "showcase",
      counter: "14 / 29",
      id: "fgLayout",
      eyebrow: "Solution",
      h: `Manual workflow`,
      topChip: { emoji: "👩🏻‍💼", chip: "Manual workflow" },
      sub: "Add a feature while keeping Preview open.",
      subInline: true,
      media: { video: "../assets/videos/wf-features-demo.mp4", contain: true, bg: "#F4F4F5", pad: "40px 40px 0", round: true },
      timeline: true,
      timelineOpts: { editBg: null, reviewBg: null },
      notes: "Proposed the flexible three-panel layout · switch features on the left, edit in the middle, preview on the right · while the demo video plays, the 'While editing' and 'Review changes' steps pulse green together (editing and reviewing happen at once)."
    },
    {
      layout: "showcase",
      counter: "14 / 29",
      id: "fgLayout2",
      eyebrow: "Solution",
      h: `Manual workflow`,
      topChip: { emoji: "👩🏻‍💼", chip: "Manual workflow" },
      sub: "Edit a block while keeping Preview open.",
      subInline: true,
      media: { video: "../assets/videos/wf-preview-demo.mp4", contain: true, bg: "#F4F4F5", pad: "40px 40px 0", round: true },
      timeline: true,
      timelineOpts: { editBg: null, reviewBg: null },
      notes: "Manual workflow (preview) · edit a block in the center while the Preview stays open on the right · while the demo video plays, the 'While editing' and 'Review changes' steps turn green together (editing and reviewing happen at once)."
    },
    /* AI-assisted workflow — same showcase layout, placeholder media (user will add the recording) */
    {
      layout: "showcase",
      counter: "14 / 29",
      id: "fgAIWorkflow",
      eyebrow: "Solution",
      h: `AI-assisted workflow`,
      topChip: { icon: IMG + "blocky-ai.png", chip: "AI-assisted" },
      sub: "Use Blocky while keeping Preview open.",
      subInline: true,
      media: { img: IMG + "wf-blocky-new-demo.webp?v=1", fill: true, bg: "#F4F4F5", pad: "40px 40px 0", round: true },
      timeline: true,
      timelineOpts: { editBg: null, reviewBg: null, alwaysActive: true },
      notes: "AI-assisted workflow · use Blocky (the AI agent) on the left while the Preview stays open on the right · 'While editing' and 'Review changes' shown green by default (editing and reviewing happen at once)."
    },
    /* NEW — inserted between 14 and 15 */
    {
      layout: "duosplit",
      counter: "15 / 29",
      id: "fgNew15",
      section: "Wayfair Internal platform",
      noHeader: true,
      panels: [
        { tone: "light", eyebrow: "Design solution", h: "A three-panel workspace", body: "Switch between manual editing and AI assistance while keeping Preview in view." },
        { tone: "dark", eyebrow: "Team vision", h: "Build an AI-driven platform", body: "Make AI part of users' everyday work." }
      ],
      notes: "Two-panel split · left: the shipped three-panel workspace · right: the team's forward vision of making AI part of everyday work."
    },
    /* NEW — three-panel relationship (workspace + AI agent = AI-driven platform) */
    {
      layout: "duosplit",
      counter: "16 / 29",
      id: "fgNew16",
      section: "Wayfair Internal platform",
      noHeader: true,
      panels: [
        { tone: "light", eyebrow: "Design solution", h: "A three-panel workspace", body: "Switch between manual editing and AI assistance while keeping Preview in view." },
        { tone: "gray", op: "+", eyebrow: "The connection", h: "Blocky in the new workspace", body: "Show how the three-panel design could support the team’s AI vision." },
        { tone: "dark", op: "=", eyebrow: "Team vision", h: "Build an AI-driven platform", body: "Make AI part of users' everyday work." }
      ],
      notes: "Three-panel relationship · the shipped three-panel workspace + our internal AI agent = an AI-driven platform · the agent slots into the same left/center/right flow."
    },
    /* Blocky agent in the real workspace (single-frame framepair) */
    {
      layout: "framepair",
      counter: "16 / 29",
      id: "fgBlockyAgent",
      section: "Wayfair Internal platform",
      h: `Blocky brings AI into the three-panel workspace,`,
      sub: "the agent on the left, editing in the center, and preview on the right.",
      bare: true,
      frames: [
        { img: IMG + "WF-Blocky-Agent-Full.webp", bg: "#F4F4F5" }
      ],
      notes: "Blocky (AI agent) running inside the real Block Builder workspace · left: the agent · center: the block being edited · right: live preview · single centered frame on gray."
    },
    /* 14 — The prototype that moved the decision forward */
    {
      layout: "mediasplit",
      counter: "17 / 29",
      id: "fgProto",
      section: "Wayfair Internal platform",
      h: `A working prototype brought the AI vision into the workspace`,
      body: `I built the prototype in our codebase so the team could try Blocky in the three-panel workspace.`,
      points: [
        "Ask Blocky to make a change",
        "Keep editing while Blocky is open",
        "Check the result in Preview without closing Blocky"
      ],
      bleed: true,
      media: { video: "../assets/videos/wf-blocky-demo.mp4", contain: true, bg: "#EDEDED", pad: "32px 24px", speed: 1.2, click: true },
      notes: "Code prototype · gave the team and stakeholders a workflow to react to · ask the AI agent to create a block → see it respond → check the result in the right-side preview · Blocky demo recording."
    },
    /* NEW — buy-in quote + outcome, inserted after the prototype */
    {
      layout: "quotesplit",
      counter: "18 / 29",
      id: "fgBuyIn",
      section: "Wayfair Internal platform",
      noHeader: true,
      quote: {
        eyebrow: "Securing team buy-in",
        text: "Hey Katherine, I really liked\nthe prototype you shared today.\nGreat work!",
        cite: "John, Director of Engineering"
      },
      right: {
        eyebrow: "After the demo",
        h: "The redesign made it onto the roadmap",
        body: "A few days after the demo, our PM reached out to add the redesign to the roadmap. I worked with engineering to scope the first release and decide what to save for later."
      },
      notes: "Securing team buy-in · the director's reaction to the prototype moved the redesign from roadmap to engineering planning · PM put it on the September roadmap, then we took it to engineering to estimate and sequence the work."
    },
    /* NEW — collaborating with engineering to scope MVP vs post-MVP (board) */
    {
      layout: "mediasplit",
      counter: "19 / 29",
      id: "fgScopeBoard",
      section: "Wayfair Internal platform",
      refPanel: true,
      h: `Scoping the release with engineering`,
      body: `I walked through the designs with engineering and we split the work together.`,
      points: [
        "Grouped the work into an MVP to ship first",
        "Deferred Auto-Save and MiniTree to post-MVP",
        "Aligned on scope before engineering estimated the work"
      ],
      media: { imgs: [IMG + "wf-scope-board.webp?v=1", IMG + "wf-planning-doc.webp?v=2"] },
      notes: "Collaborating with engineering to scope the release · we walked through the designs together and split the work into an MVP (ship first) and post-MVP follow-ups (Auto-Save, MiniTree) · the board is shown as a reference for how we grouped and sequenced the work with the team."
    },
    /* Section cover — Solution */
    {
      layout: "divider",
      id: "fgSolutionCover",
      bgLight: "var(--indigo-50)",
      center: true,
      h: "Solution",
      notes: "Section cover · opens the Solution walkthrough."
    },
    /* Solution — Flexible panel architecture */
    {
      layout: "fullimage",
      id: "fgFlexPanel",
      img: IMG + "WF-Flexible-Panel-Architecture.webp?v=3",
      notes: "Flexible panel architecture · how the three-panel workspace is structured so panels can flex and swap."
    },
    /* Solution — project overview (moved under the scope board) */
    {
      layout: "showcase",
      id: "fgPov",
      eyebrow: "Project overview",
      h: `Edit and preview side by side`,
      titleChip: { emoji: "👩🏻‍💼", chip: "Manual workflow" },
      media: { img: IMG + "WF-IA.webp?v=3", fill: true, round: true, bg: "#F4F4F5" },
      caps: [
        { pos: "Left", label: "Switch features" },
        { pos: "Center", label: "Edit the page" },
        { pos: "Right", label: "Preview changes" }
      ],
      notes: "Solo designer · led research + design · shipped with my PM and engineers in two phases. · Walk the three panels: switch features on the left, edit in the middle, preview on the right."
    },
    /* Solution — AI-assisted workflow (Blocky agent) */
    {
      layout: "showcase",
      id: "fgPovAI",
      eyebrow: "Project overview",
      h: `Switch seamlessly from manual editing to AI assistance`,
      titleChip: { icon: IMG + "blocky-ai.png", chip: "AI-assisted workflow" },
      media: { img: IMG + "Wayfair-Blocky.webp?v=5", fill: true, bg: "#F4F4F5" },
      caps: [
        { pos: "Left", label: "Blocky AI agent" },
        { pos: "Center", label: "Edit the page" },
        { pos: "Right", label: "Preview changes" }
      ],
      notes: "Solution (AI-assisted workflow) · same three-panel workspace, now with the Blocky AI agent on the left · ask Blocky in the left panel, edit in the center, preview on the right."
    },
    /* 20 — Impact (big numbers) */
    {
      layout: "statcols",
      counter: "22 / 29",
      id: "fgImpact",
      section: "Wayfair Internal platform",
      h: `Impact`,
      cards: [
        { num: "68h", num2: "→ 1h", green: true, numRed: true, lead: "Average time to build a Flex page" },
        { num: "10.7%", num2: "→ 40–50%", green: true, numRed: true, lead: "Share of active users who used the AI agent" },
        { num: "50–67%", num2: "→ 21–28%", green: true, numRed: true, lead: "Drop-off when adding a block" }
      ],
      notes: "Impact (big numbers) · Flex page build time dropped from ~68 hours to ~1 hour (~98% less) · AI agent adoption rose from 10.7% to over 40% of active users · drop-off in the AI add-block flow fell from 50–67% to 21–28% (cut by roughly half) · these mirror the earlier adoption / drop-off slide · CONFIRM exact figures before presenting."
    },
    /* 20b — Impact (supporting visuals) */
    {
      layout: "quotewall",
      counter: "22 / 29",
      id: "fgImpactVisual",
      section: "Wayfair Internal platform",
      eyebrow: "User impact",
      h: `What users said after launch`,
      quotes: [
        { text: "Blocky has saved me so much time.", who: "— PM" },
        { text: "Blocky is a game changer.", who: "— Commercial" },
        { text: "Blocky is the best!!", who: "— Marketing" },
        { text: "Love the BB UI these days — feels like the team is constantly looking for ways to make the UI easy to use and understand, and are willing to make major changes to do so!", who: "— Engineer" },
        { text: "Overall, the UI is intuitive and easy to use.", who: "— Marketing" },
        { text: "It already does everything I need it to!", who: "— Engineer" },
        { text: "I super love the new left-sidebar UI.", who: "— Marketing" },
        { text: "Y’all doing an amazing job with Block Builder! Can’t wait for new features and updates.", who: "— Engineer" },
        { text: "Love what you’re doing!", who: "— PM" }
      ],
      media: { img: IMG + "WF-slack-rollout.webp?v=3", bg: "#F4F2F5" },
      notes: "Impact · user quotes on the left (up to ~10), Slack rollout screenshot on the right · replace the placeholder quotes with the real ones."
    },
    {
      layout: "overview",
      id: "fgProject2Cover",
      bgLight: "var(--fuchsia-50)",
      tag: "Project 2",
      h: `Wayfair Shop with AI`,
      steps: ["Context & product strategy", "Technical exploration", "AI-assisted building", "Product vision & demo"],
      notes: "Section cover · opens Project 2 — Wayfair Shop with AI · bottom row previews the four phases of the walkthrough."
    },
    {
      layout: "projectcover",
      id: "fgProject2Cover2",
      h: `Helping teams build and evaluate AI shopping experiences`,
      body: `As the solo designer, I built a live-site Chrome extension and an automated evaluation framework to support cross-team product development.`,
      mediaBg: "var(--fuchsia-700)",
      notes: "Project 2 title card · built a Chrome extension to explore an in-house AI shopping experience, support near-term UX improvements, and prepare a vision for leadership · placeholder image, swap in the prototype screenshot before presenting."
    },
    {
      layout: "impactsplit",
      id: "fgShopAIContext",
      section: "Wayfair Shop with AI",
      eyebrow: "Context",
      bleed: true,
      h: `Wayfair’s first conversational AI shopping agent`,
      body: `We partnered with Google to accelerate time to market rather than building an in-house agent. Shop with AI is now live on desktop and mobile web only, with A/B testing underway before general availability.`,
      media: { img: IMG + "wf-shopwithai-context.webp", frame: true, addr: "wayfair.com", bg: "#F4F4F5" },
      notes: "Project 2 context · Wayfair's first conversational AI shopping agent · partnered with Google to launch Shop with AI rather than building in-house, to accelerate time to market · Wayfair.com with the Shop with AI panel open."
    },
    {
      layout: "scopemap",
      id: "fgShopAIScope",
      section: "Wayfair Shop with AI",
      eyebrow: "Team & scope",
      h: `A sole designer across a complex cross-functional group`,
      notes: "Team & scope · I'm the only designer, paired with 1 PM (who reports to a Director and Associate Director) and an 8-person engineering team · we build the agent with the Machine Learning and Data Science teams, and most importantly the Google team · I also align the design with the Homepage, PDP, Browse, and Search teams so it meets each team's UX standards."
    },
    {
      layout: "duosplit",
      id: "fgShopAIRole",
      section: "Wayfair Shop with AI",
      noHeader: true,
      eyebrow: "My role",
      panels: [
        { tone: "fuchsia-light", emoji: "⚡", eyebrow: "Short term", h: "Improve the existing AI experience", body: "Design new features, refine existing interactions, and improve the quality of the live shopping experience." },
        { tone: "fuchsia-dark", emoji: "🔭", eyebrow: "Long term", h: "Shape the vision for an in-house AI agent", body: "Bring the product vision to life through interactive prototypes to help the team explore feasibility and gain leadership buy-in." }
      ],
      notes: "My role · short term: improve the existing Shop with AI experience (new features, refined interactions, higher quality) · long term: shape the vision for an in-house AI agent through interactive prototypes to show feasibility and win leadership buy-in."
    },
    {
      layout: "challenge",
      id: "fgShopAIGoal",
      section: "Wayfair Shop with AI",
      bgLight: "var(--fuchsia-50)",
      chipTone: "fuchsia",
      tag: "Challenges",
      h: `Our workflows couldn’t keep up with rapid releases`,
      cols: [
        { label: "Challenge 01", h: "Difficult to validate new experiences on the real site" },
        { label: "Challenge 02", h: "AI quality checks couldn’t keep up with new releases" }
      ],
      notes: "Challenges · our workflows couldn't keep up with rapid releases · (1) difficult to validate new experiences on the real site · (2) AI quality checks couldn't keep up with new releases."
    },
    {
      layout: "branchtree",
      id: "fgShopAIObjective",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "My design approach",
      h: `Turn imagination into reality`,
      node: "One interactive prototype",
      cols: [
        { emoji: "⚡", h: "Support current development", body: "Validate the upcoming side-by-side experience on real Wayfair pages." },
        { emoji: "🔭", h: "Shape the future product", body: "Demonstrate a realistic in-house AI shopping experience to gain executive buy-in." }
      ],
      notes: "My design approach · turn imagination into reality · one interactive prototype branches into two goals — support current development (validate the side-by-side experience on real Wayfair pages) and shape the future product (demonstrate a realistic in-house AI shopping experience to gain executive buy-in)."
    },
    {
      layout: "optioncards",
      id: "fgShopAIOptions",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "Prototyping strategy",
      h: `Three prototyping options`,
      cols: [
        { icon: "figma", h: "Figma Make", reason: "Outdated Figma files would require recreating live pages." },
        { icon: "html", h: "Standalone HTML", reason: "Rebuilding the site and its responsive interactions would take too long." },
        { icon: "github", h: "Existing site repo", reason: "Site code spans multiple repos, and Google owns the AI drawer." }
      ],
      notes: "Prototyping strategy · three prototyping options and why each was ruled out — Figma Make (outdated files would require recreating live pages), Standalone HTML (rebuilding the site and its responsive interactions would take too long), and the existing site repo (code spans multiple repos, and Google owns the AI drawer)."
    },
    {
      layout: "optionpick",
      id: "fgShopAIPick",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "Prototyping strategy",
      h: `A Chrome extension works on the real site`,
      cols: [
        { icon: "figma", h: "Figma Make", reason: "Outdated Figma files would require recreating live pages." },
        { icon: "html", h: "Standalone HTML", reason: "Rebuilding the site and its interactions would take too long." },
        { icon: "github", h: "Existing site repo", reason: "Code spans multiple repos, and Google owns the AI drawer." }
      ],
      pickBadge: "4",
      pick: {
        img: "wf-shopwithai-extension.webp?v=2",
        h: "A custom Chrome extension",
        reason: "I built an extension that layers the prototype straight onto live Wayfair pages — full control, nothing to rebuild."
      },
      notes: "Prototyping strategy · the three options are ruled out and the fourth wins — I built a custom Chrome extension that layers the prototype directly onto live Wayfair pages, giving full control with nothing to rebuild. On advance, the three rejected options shift left and dim while the chosen extension appears on the right."
    },
    {
      layout: "mediafeatures",
      id: "fgShopAISideBySide",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "Design considerations",
      h: `Side-by-side needs to work with the rest of the site`,
      media: { txt: "Side-by-side prototype video" },
      items: [
        { label: "Responsive layouts", body: "Explore how the page adapts across breakpoints." },
        { label: "Existing interactions", body: "Keep right-side drawers, quick view, and modals accessible." },
        { label: "Live site content", body: "Account for promotional banners, badges, and changing page content." }
      ],
      notes: "Design considerations · side-by-side needs to work with the rest of the site — responsive layouts (how the page adapts across breakpoints), existing interactions (keep right-side drawers, quick view, and modals accessible), and live site content (promotional banners, badges, and changing page content). Video to be added."
    },
    {
      layout: "challenge",
      id: "fgShopAIChallenge2Intro",
      section: "Wayfair Shop with AI",
      bgLight: "var(--fuchsia-50)",
      chipTone: "fuchsia",
      tag: "Challenge 2",
      h: `Slow quality checks`,
      notes: "Challenge 2 divider · slow quality checks · sets up the AI-evaluation bottleneck in the next slide."
    },
    {
      layout: "rolesplit",
      id: "fgShopAIBottleneck",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "Challenge 02: Slow quality checks",
      eyebrowTone: "fuchsia",
      h: `AI quality checks lagged behind new releases`,
      cols: [
        { emoji: "⏳", h: "Reliance on external evaluation", body: "Google’s evaluation results often take 1–2 weeks, limiting our ability to check AI quality independently." },
        { emoji: "🔁", h: "Resource-intensive QA", body: "Each new feature requires benchmark testing and QA. A bug bash takes at least 10 people-hours." }
      ],
      notes: "Challenge 02: Slow quality checks · AI quality checks lagged behind new releases — reliance on external evaluation (Google’s evaluation results often take 1–2 weeks, limiting our ability to check AI quality independently) and resource-intensive QA (each new feature requires benchmark testing and QA; a bug bash takes at least 10 people-hours)."
    },
    {
      layout: "flowchart",
      id: "fgShopAIEvalFramework",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "Solution 2",
      h: `A framework for AI and design quality checks`,
      inputs: [
        { emoji: "💬", title: "Response rubric", sub: "Quality, tone and overall reply" },
        { emoji: "📋", title: "Design rubric", sub: "Tokens, components and layout" },
        { emoji: "👥", title: "Real customer prompts", sub: "10–20 prompts, 3 runs each" }
      ],
      steps: [
        { emoji: "🤖", title: "Claude Code · Computer Use", sub: "Enter prompts, inspect UI, capture screenshots" },
        { emoji: "📊", title: "Evaluation report · Google Sheets", sub: "Pass / Partial / Fail, screenshots, recommendations" },
        { emoji: "💬", title: "Slack notification", sub: "Automatically share a weekly report" },
        { emoji: "🧑", title: "Human review & issue handoff", sub: "Validate findings before sharing with engineering" },
        { emoji: "🗓️", title: "Weekly schedule", sub: "Every Friday at noon" }
      ],
      loop: true,
      notes: "AI evaluation workflow · a framework for AI and design quality checks. Inputs — a response rubric (quality, tone and overall reply), a design rubric (tokens, components, layout) and real customer prompts (10–20 prompts, 3 runs each) — feed Claude Code + Computer Use (enter prompts, inspect UI, capture screenshots), which produces an evaluation report in Google Sheets (Pass/Partial/Fail, screenshots, recommendations), a Slack notification (weekly report), human review and issue handoff (validate before sharing with engineering), on a weekly schedule (every Friday at noon) that loops back."
    },
    { layout: "blank", id: "fgP2Blank10", notes: "" },
    {
      layout: "impactnext",
      id: "fgShopAIImpact",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "Impact & reflection",
      h: `Helping teams build and evaluate AI experiences`,
      cards: [
        { emoji: "🚀", h: "Shared live-site prototype", body: "First MVP in under an hour. Packaged and shared with PMs and engineers to explore real interactions. Positive director feedback." },
        { emoji: "✅", h: "Repeatable AI quality checks", body: "Manual QA: at least 10 person-hours per bug bash. Automated checks: about 30 minutes per run, plus human review." }
      ],
      next: {
        label: "Next step: Share the framework across CT",
        body: "My Design Director encouraged me to present the framework at the CT-wide AI meeting so other teams can adapt the AI and design evaluation workflow for their own AI products."
      },
      notes: "Impact & reflection · helping teams build and evaluate AI experiences · (1) shared live-site prototype — first MVP in under an hour, packaged and shared with PMs and engineers, positive director feedback · (2) repeatable AI quality checks — manual QA takes at least 10 person-hours per bug bash vs. about 30 minutes per automated run plus human review · next step: share the framework across CT — my Design Director encouraged me to present it at the CT-wide AI meeting so other teams can adapt the AI and design evaluation workflow."
    },
    {
      layout: "challenge",
      id: "fgWhatsNext",
      bgLight: "var(--fuchsia-100)",
      h: `What’s next?`,
      notes: "Section divider · what's next · light purple background · transitions into the Figma pitch."
    },
    {
      layout: "nextduo",
      id: "fgFigmaPitch",
      section: "Wayfair Shop with AI",
      bgLight: "#FFFFFF",
      eyebrow: "What I bring to Figma",
      h: `Combining design craft and a builder mindset to drive impact`,
      cards: [
        { img: "WF-IA.webp", bg: "#9743AF", label: "As a designer", caption: "Identify the right problems and design solutions that drive measurable impact" },
        { phTxt: "Placeholder", bg: "var(--fuchsia-700)", label: "As a builder", caption: "Proactively build, validate, and deliver tools that improve how teams work" }
      ],
      notes: "What I bring to Figma · bringing design craft and a builder mindset to AI products · as a designer — identify the right problems and design solutions that drive measurable impact · as a builder — proactively build, validate, and deliver tools that improve how teams work. Second card image is a placeholder for now."
    },
    {
      layout: "thankyou",
      id: "fgThankYou",
      bg: "#0A0A0B",
      h: `Thank you`,
      notes: "Closing thank-you slide · deep black background · centered 'Thank you' only."
    },
    /* 22 — Appendix (divider) */
    {
      layout: "divider",
      counter: "23 / 29",
      id: "fgAppendix",
      section: "Wayfair Internal platform",
      h: "Appendix",
      notes: "Appendix divider · supplementary slides follow."
    },
    /* Appendix — Agenda (chapters) */
    {
      layout: "chapters",
      id: "fgAgenda",
      section: "about me",
      h: `agenda.`,
      items: [
        { name: "about me.", desc: "Experience, how I think, and how I work." },
        { name: "the work.", desc: "Internal Platform Redesign" },
        { name: "the final pitch.", desc: "Why Figma, and what I'd bring." }
      ],
      notes: "Agenda · 3 chapters: about me → the work (Internal Platform Redesign) → the final pitch"
    },
    /* Appendix — How I work & think (principles, 2×2) */
    {
      layout: "principles",
      id: "fgPrinciples",
      section: "about me",
      h: `How I work & think as a Product Builder`,
      items: [
        { name: "Finding clarity", icon: IMG + "icon-finding-clarity.webp", desc: "I look at how people work and where they get stuck. That helps me figure out what to solve first." },
        { name: "Thinking in systems", icon: IMG + "icon-thinking-in-systems.webp", desc: "I look at how workflows, features, and constraints fit together. That shapes what I change in the design." },
        { name: "Prototyping to think", icon: IMG + "icon-prototyping-to-think.webp", desc: "I prototype in code to explore ideas early. It helps me see what works and gives the team something to try." },
        { name: "Building with AI", icon: IMG + "icon-building-with-ai.webp", desc: "I use AI to turn ideas into working prototypes and tools. I test what it builds before I share or ship it." }
      ],
      notes: "How I work & think · 4 principles: finding clarity · thinking in systems · prototyping to think · building with AI"
    },
    /* Appendix — Solution 1: workflows a clearer home (text left, video right) */
    {
      layout: "mediasplit",
      counter: "20 / 29",
      id: "fgSolution1",
      section: "Wayfair Internal platform",
      reverse: true,
      eyebrow: "Solution",
      eyebrowInBody: true,
      h: `Gave different workflows a clearer home.`,
      media: { video: "../assets/videos/wf-solution1.webm", cropTL: true, zoom: "135%", bg: "#F4F4F5" },
      notes: "Solution · each workflow gets a clearer home in the workspace."
    },
    /* Appendix — Solution 2: deep hierarchies easier to navigate (video left, text right) */
    {
      layout: "mediasplit",
      counter: "21 / 29",
      id: "fgSolution2",
      section: "Wayfair Internal platform",
      reverse: true,
      eyebrow: "Solution",
      eyebrowInBody: true,
      h: `Made deep hierarchies easier to navigate.`,
      media: { video: "../assets/videos/wf-solution2.webm", cropTL: true, zoom: "135%", bg: "#F4F4F5" },
      notes: "Solution · navigating deep / nested hierarchies is faster and clearer."
    },
    /* Appendix — MVP vs post-MVP rollout plan (moved to appendix) */
    {
      layout: "phasesplit",
      counter: "23 / 29",
      id: "fgRollout",
      section: "Wayfair Internal platform",
      noHeader: true,
      h: "Give users time to adjust without delaying the rollout",
      left: {
        eyebrow: "MVP · Ship first",
        h: "Three-panel workspace",
        img: IMG + "WF-MVP.webp",
        crop: true,
        zoom: "100%",
        fitH: true,
        bg: "#FFFFFF"
      },
      right: {
        eyebrow: "Post-MVP · Build next",
        h: "Direct navigation to nested blocks",
        img: IMG + "WF-IA.webp",
        crop: true,
        zoom: "200%",
        bg: "#FFFFFF"
      },
      notes: "Rollout plan · ship the three-panel workspace first as the MVP · build direct navigation to nested blocks in a later phase · phased so users have time to adjust without holding up the launch."
    },
    /* Appendix — Research findings: workflows varied */
    {
      layout: "showcase",
      counter: "23 / 29",
      id: "fgNew1",
      section: "Wayfair Internal platform",
      eyebrow: "Research findings",
      eyebrowInBody: true,
      h: `Workflows varied across roles and even within the same role`,
      chipsImg: IMG + "wf-role-chips.svg?v=3",
      tightTop: true,
      timeline: true,
      timelineOpts: { editCols: [170, 523, 877] },
      noHeader: true,
      media: { reveal: true, img: IMG + "wf-workflows-pm.svg?v=4", revealImg: IMG + "wf-workflows-preview.svg?v=10", contain: true, bg: "#FFFFFF" },
      notes: "Research findings · each PM took a different path (update a page via nested drawers / set up an A/B test via Experiments / set up targeting via Targeted Instances) but all converged on the same shared preview flow (Details ↔ Block Preview)."
    },
    /* Appendix — Three-panel design (new vs old layout) */
    {
      layout: "threepanel",
      counter: "23 / 29",
      id: "fgThreePanel",
      section: "Wayfair Internal platform",
      eyebrow: "Three-panel design",
      eyebrowInBody: true,
      h: `I redesigned the workspace so users could edit and preview side by side`,
      newLabel: "New layout",
      flows: [
        { chip: "Product A", title: "Update a page" },
        { chip: "Product B", title: "Set up an A/B test" },
        { chip: "Product C", title: "Set up targeting" }
      ],
      oldLabel: "Old layout",
      oldTitle: "One right-side panel<br>Switch views with a toggle",
      imgs: [IMG + "WF-3panel-1.webp?v=1", IMG + "WF-3panel-2.webp?v=1", IMG + "WF-3panel-3.webp?v=1"],
      notes: "Three-panel design · each role (Product A update a page / Product B A/B test / Product C targeting) gets navigation, editor, and preview side by side · click the image to step through: preview → details → nested block · text stays fixed, only the diagram cycles."
    },
    /* Appendix — Three-panel design (old layout: nested block / details / preview as separate panels) */
    {
      layout: "threepanel",
      counter: "23 / 29",
      id: "fgThreePanelOld",
      section: "Wayfair Internal platform",
      eyebrow: "Three-panel design",
      eyebrowInBody: true,
      h: `I redesigned the workspace so users could edit and preview side by side`,
      newLabel: "New layout",
      flows: [
        { chip: "Product A", title: "Update a page" },
        { chip: "Product B", title: "Set up an A/B test" },
        { chip: "Product C", title: "Set up targeting" }
      ],
      oldLabel: "Old layout",
      imgs: [IMG + "WF-3panel-old.webp?v=1"],
      notes: "Three-panel design (old layout) · same new three-panel workspace on top · the old layout is shown below as three disconnected panels, nested block drawer, details, and preview, that users had to jump between · fixed overlay text, static diagram."
    },
    /* 12 — What I learned */
    {
      layout: "showcase",
      counter: "25 / 29",
      id: "fgLearned",
      eyebrow: "Research insight",
      h: `Workflows varied across and within roles, but previewing changes was a shared need.`,
      bigMedia: true,
      media: { img: IMG + "wf-workflow-map.svg?v=3", contain: true, bg: "#FFFFFF" },
      notes: "Interviews + workflow audits + card sorting helped me see what should be flexible and what should stay visible. · Illustrative workflows: different roles take different paths but all end at 'preview changes' in one shared platform."
    },
    /* 10 — What the redesign fixed (before / after) */
    {
      layout: "compare",
      counter: "26 / 29",
      id: "fgBefAft",
      eyebrow: "What the redesign fixed",
      h: `I turned one overloaded editing page into three focused panels.`,
      cols: [
        {
          img: IMG + "WF-old-bb.webp",
          label: "The old editor",
          pts: [
            `<strong class="cmp-term">Information overload</strong>: fields, blocks, and versions all loaded on one scrolling page`,
            `<strong class="cmp-term">Poor grouping</strong>: related controls weren't visually connected`,
            `<strong class="cmp-term">Ambiguous home</strong>: no fixed place to navigate from or get re-oriented`
          ]
        },
        {
          img: IMG + "WF-IA.webp",
          label: "The three-panel redesign",
          pts: [
            `<strong class="cmp-term cmp-term--fix">One job per panel</strong>: navigate, edit, and preview are separated`,
            `<strong class="cmp-term cmp-term--fix">Clear grouping</strong>: each task lives in its own space`,
            `<strong class="cmp-term cmp-term--fix">A stable home</strong>: the Block Tree is always there to move around`
          ]
        }
      ],
      notes: "Framed against UI Tenets & Traps: the old single-page editor hit information overload, poor grouping, and an ambiguous home · the three-panel workspace gives each job its own panel and keeps the Block Tree as a stable anchor to navigate and reorient."
    },
    /* 13b — How I shaped the direction (process: understand / explore / prototype) */
    {
      layout: "gallery",
      counter: "28 / 29",
      id: "fgDirection",
      section: "Wayfair Internal platform",
      eyebrow: "How I shaped the direction",
      h: `I started by understanding the workflows, exploring different workspace models, and prototyping the strongest ideas.`,
      cards: [
        { cap: "01 · Understand", sub: "Existing workflows + user interviews + workshop", img: IMG + "WF-Design-Expolration2.webp", contain: true, ar: "4/3" },
        { cap: "02 · Explore", sub: "Industry design patterns", img: IMG + "WF-competitive-research.webp", contain: true, ar: "4/3" },
        { cap: "03 · Prototype", sub: "Test ideas + align with the team", img: IMG + "WF-IA.webp", contain: true, ar: "4/3" }
      ],
      notes: "How I shaped the direction · understand (workflows, interviews, workshop) → explore (industry patterns) → prototype (test + align) · swap in the real workshop / competitor / prototype screenshots."
    },
    /* 12 — The problem, by role (ledger) */
    {
      layout: "ledger",
      counter: "29 / 29",
      id: "fgProblemRoles",
      topLeft: "Katherine Swei",
      topCenter: "Wayfair Internal platform",
      topRight: "Portfolio",
      title: "The problem",
      paras: [
        "As Block Builder grew to support more work across Wayfair, we added templates to give teams a starting point for building pages.",
        "Once editing began, people still had to scroll through a long column to find features or open drawers one by one to reach a nested block."
      ],
      rows: [
        { k: "Product", v: "Finding the right settings while setting up an A/B test." },
        { k: "Marketing", v: "Scrolling to find the right feature while updating page content." },
        { k: "Commercial", v: "Opening several drawers to reach a nested storefront content block." },
        { k: "Engineering", v: "Moving through nested drawers to inspect a page's structure." },
        { k: "Data Science", v: "Locating analysis features in the shared workspace." }
      ],
      notes: "Same problem, felt differently by each team · ties the scrolling / nested-drawer pain to real workflows across Product, Marketing, Commercial, Engineering, and Data Science."
    },
  ]
};

/* Hash of the pristine (file) figma slides — used to detect when the source changed
   so a stale, persisted UI structure can be dropped and the file wins. */
(function () {
  function hash(str) { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return h.toString(36); }
  try { DECKS.figma._srcHash = hash(JSON.stringify(DECKS.figma.slides)); } catch (e) {}
})();

/* One-time: move any presenter notes/comments that were saved by index onto the new
   stable per-slide id keys, so they stop drifting when slides are added or removed. */
(function migrateFigmaNotesToIds() {
  try {
    if (localStorage.getItem("ksp_mig_figma_idnotes_v1")) return;
    const slides = DECKS.figma.slides;
    ["ksp_notes_", "ksp_comments_"].forEach(prefix => {
      slides.forEach((s, i) => {
        if (!s.id) return;
        const oldK = prefix + "figma_" + i;
        const newK = prefix + "figma_id_" + s.id;
        const v = localStorage.getItem(oldK);
        if (v != null && localStorage.getItem(newK) == null) localStorage.setItem(newK, v);
        if (v != null) localStorage.removeItem(oldK);
      });
    });
    localStorage.setItem("ksp_mig_figma_idnotes_v1", "1");
  } catch (e) {}
})();

/* ---------- ONE-TIME NOTE/COMMENT MIGRATIONS (device-local remaps after structural edits) ----------
   Presenter notes/comments are saved per-slide by index. When a slide is inserted into a deck in
   source, saved overrides at/after that index must shift up by one so they stay attached to the
   right slide; the inserted slide starts empty. Each migration runs once (guarded by a flag). */
(function runNoteMigrations() {
  function insertAt(deckId, index) {
    ["ksp_notes_", "ksp_comments_"].forEach(prefix => {
      const p = prefix + deckId + "_";
      for (let i = 60; i >= index; i--) {
        const v = localStorage.getItem(p + i);
        if (v != null) { localStorage.setItem(p + (i + 1), v); localStorage.removeItem(p + i); }
      }
      localStorage.removeItem(p + index); // the newly inserted slide starts with no override
    });
  }
  function reorderRange(deckId, base, oldIndices) {
    ["ksp_notes_", "ksp_comments_"].forEach(prefix => {
      const p = prefix + deckId + "_";
      const vals = oldIndices.map(oi => localStorage.getItem(p + oi));
      vals.forEach((v, k) => {
        if (v != null) localStorage.setItem(p + (base + k), v);
        else localStorage.removeItem(p + (base + k));
      });
    });
  }
  function swapAt(deckId, a, b) {
    ["ksp_notes_", "ksp_comments_"].forEach(prefix => {
      const p = prefix + deckId + "_";
      const va = localStorage.getItem(p + a), vb = localStorage.getItem(p + b);
      if (vb != null) localStorage.setItem(p + a, vb); else localStorage.removeItem(p + a);
      if (va != null) localStorage.setItem(p + b, va); else localStorage.removeItem(p + b);
    });
  }
  function removeAt(deckId, index) {
    ["ksp_notes_", "ksp_comments_"].forEach(prefix => {
      const p = prefix + deckId + "_";
      localStorage.removeItem(p + index); // drop the deleted slide's override
      for (let i = index + 1; i <= 61; i++) {
        const v = localStorage.getItem(p + i);
        if (v != null) { localStorage.setItem(p + (i - 1), v); localStorage.removeItem(p + i); }
        else { localStorage.removeItem(p + (i - 1)); }
      }
    });
  }
  // Move all Blocky notes/comments onto the combined deck's core keys, offset by the core length.
  function mergeBlockyNotes(coreLen) {
    ["ksp_notes_", "ksp_comments_"].forEach(prefix => {
      for (let j = 0; j <= 80; j++) {
        const v = localStorage.getItem(prefix + "blocky_" + j);
        if (v != null) {
          localStorage.setItem(prefix + "core_" + (coreLen + j), v);
          localStorage.removeItem(prefix + "blocky_" + j);
        }
      }
    });
  }
  const migrations = [
    // Inserted "PROJECT CHALLENGE" statement slide at core index 4 (slide 5, after slide 4).
    { flag: "ksp_mig_core_projchallenge_v1", run: () => insertAt("core", 4) },
    // Duplicated "7 user groups…" slide — copy inserted at core index 3 (slide 4).
    { flag: "ksp_mig_core_dup_userworkflows_v1", run: () => insertAt("core", 3) },
    // Inserted "Wayfair context" slide at core index 1 (slide 2, after slide 1).
    { flag: "ksp_mig_core_wayfair_context_v1", run: () => insertAt("core", 1) },
    // Inserted "Agenda" slide at core index 1 (slide 2, after slide 1).
    { flag: "ksp_mig_core_agenda_v1", run: () => insertAt("core", 1) },
    // Inserted "Solving Problem A" HMW slide at core index 9 (slide 10, after slide 9).
    { flag: "ksp_mig_core_hmw_problema_v1", run: () => insertAt("core", 9) },
    // Swapped Problem A (cols) and the HMW statement — core indices 9 and 10.
    { flag: "ksp_mig_core_swap_problema_hmw_v1", run: () => swapAt("core", 9, 10) },
    // Deleted the "Design challenge" statement slide at core index 12 (slide 13).
    { flag: "ksp_mig_core_del_designchallenge_v1", run: () => removeAt("core", 12) },
    // Moved directions/direction/validated (old core indices 12,13,14) before Problem B (old index 11).
    { flag: "ksp_mig_core_move_explorations_v1", run: () => reorderRange("core", 11, [12, 13, 14, 11]) },
    // Duplicated "What is Block Builder" slide — copy inserted at core index 4 (slide 5).
    { flag: "ksp_mig_core_dup_whatisbb_v1", run: () => insertAt("core", 4) },
    // Deleted that duplicate again — remove core index 4 and shift later notes back down.
    { flag: "ksp_mig_core_del_whatisbb_dup_v1", run: () => removeAt("core", 4) },
    // Combined decks: move Blocky notes onto core keys after the Block Builder slides. Runs before later index-based swaps.
    { flag: "ksp_mig_merge_blocky_into_core_v1", run: () => mergeBlockyNotes(MERGE_CORE_LEN) },
    // Swapped "I explored three directions" (index 11 / slide 12) with "How I designed within the constraint" (index 30 / slide 31).
    { flag: "ksp_mig_core_swap_explore_constraint_v1", run: () => swapAt("core", 11, 30) },
    // Moved "Then, I validated the direction…" from index 13 (slide 14) to index 32 (slide 33), after the appendix. Slides 14–32 shift down one.
    { flag: "ksp_mig_core_move_validate_after_appendix_v1", run: () => reorderRange("core", 13, [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 13]) },
    // Inserted "Solving Problem B" dark statement at index 14 (slide 15), after Problem B. Everything from index 14 shifts down one.
    { flag: "ksp_mig_core_insert_hmw_problemb_v1", run: () => insertAt("core", 14) },
    // Removed "THE PLATFORM CONSTRAINT" reframe at index 15 (slide 16). Everything after shifts up one.
    { flag: "ksp_mig_core_del_platform_constraint_v1", run: () => removeAt("core", 15) },
    // Inserted "Business impact" slide at index 26 (slide 27), after the SHIPPED slide. Everything from index 26 shifts down one.
    { flag: "ksp_mig_core_insert_business_impact_v1", run: () => insertAt("core", 26) },
    // Swapped "Giving Blocky a personality" (index 50 / slide 51) with "The final solution" (index 52 / slide 53).
    { flag: "ksp_mig_core_swap_personality_finalsolution_v1", run: () => swapAt("core", 50, 52) }
  ];
  migrations.forEach(m => {
    try {
      if (localStorage.getItem(m.flag)) return;
      m.run();
      localStorage.setItem(m.flag, "1");
    } catch (e) {}
  });
})();

/* ---------- SLIDE RENDERING ---------- */
function esc(s) { return (s == null ? "" : String(s)); }
function liList(arr, cls) { return `<ul class="${cls || "l-list"}">${arr.map(li => `<li>${li}</li>`).join("")}</ul>`; }
const CHIP_EMOJI = {
  "Product": "🧑🏻‍💼",
  "Marketing": "🧑🏾‍🏫",
  "Commercial": "🧑🏽‍💼",
  "Design": "🧑🏼‍🎨",
  "Engineering": "🧑🏿‍💻",
  "Data Science": "🧑🏽‍🔬",
  "Business Analytics": "🧑🏾‍💻"
};
function chipRow(chips, stories, images) {
  if (!chips || !chips.length) return "";
  const ico = `<svg class="chip-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="8" r="3.6" fill="currentColor"/><path d="M5 19.5c0-3.6 3.1-5.5 7-5.5s7 1.9 7 5.5z" fill="currentColor"/></svg>`;
  const click = stories && stories.length;
  const attr = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const lis = chips.map((c, i) => {
    const icon = CHIP_EMOJI[c] ? `<span class="chip-emoji" aria-hidden="true">${CHIP_EMOJI[c]}</span>` : ico;
    const img = images && images[i] ? ` data-img="${attr(images[i])}"` : "";
    return `<li${click ? ` class="chip--click" data-story="${attr(stories[i])}"${img} role="button" tabindex="0"` : ""}>${icon}<span>${esc(c)}</span></li>`;
  }).join("");
  return `<ul class="chip-list chip-list--lg chip-list--row${click ? " chip-list--click" : ""}">${lis}</ul>`;
}

function pfTimelineSVG(opts) {
  const simple = opts && opts.simple;
  const LN = "#C9CBD3", DOT = "var(--neutral-400)";
  const GREEN = "var(--green-800)";
  const pill = (cx, w, label, step, bg) => {
    const x = cx - w / 2;
    const fill = bg || "#FFFFFF";
    const stroke = bg || "#DDDEE3";
    const txt = bg ? "#FFFFFF" : "var(--neutral-400)";
    const wt = bg ? "500" : "400";
    return `<g class="pf-chip"${step ? ` data-step="${step}"` : ""}><rect x="${x}" y="46" width="${w}" height="30" rx="15" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/><text x="${cx}" y="61" text-anchor="middle" dominant-baseline="central" font-size="15" fill="${txt}" font-weight="${wt}">${label}</text></g>`;
  };
  const cg = "stroke-width=\"1.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"";
  const dot = cx => `<circle class="pf-conn__dot" cx="${cx}" cy="102" r="5" fill="${DOT}" stroke="none"/>`;
  const stub = cx => `<path d="M${cx} 76 V102" stroke="${LN}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  const editCols = opts && opts.editCols;
  const editBranch = editCols
    ? `<g class="pf-edit-branch" stroke="${LN}" ${cg}><path d="M367.5 46 V22"/><path d="M${Math.min(367.5, ...editCols)} 22 H${Math.max(367.5, ...editCols)}"/>${editCols.map(x => `<path d="M${x} 22 V-10"/>`).join("")}</g>`
    : "";
  const connectors = simple
    ? `${editBranch}<g class="pf-stub" data-step="edit">${stub(367.5)}${dot(367.5)}</g><g class="pf-stub" data-step="review">${stub(905)}${dot(905)}</g>`
    : `<g class="pf-conn" data-step="edit-a" stroke="${LN}" ${cg}><path d="M175 -20 V20 H367.5"/></g>
        <g class="pf-conn" data-step="edit-b" stroke="${LN}" ${cg}><path d="M560 -20 V20 H367.5"/></g>
        <g class="pf-conn" data-step="edit" stroke="${LN}" ${cg}><path d="M367.5 20 V46 M367.5 76 V102"/>${dot(367.5)}</g>
        <g class="pf-conn" data-step="review" stroke="${LN}" ${cg}><path d="M905 -20 V46 M905 76 V102"/>${dot(905)}</g>`;
  const vb = simple ? (editCols ? "0 -14 1120 134" : "0 40 1120 78") : "0 -20 1120 140";
  return `<svg class="pf-tl${opts && opts.alwaysActive ? " is-tl-active" : ""}" viewBox="${vb}" preserveAspectRatio="xMidYMin meet" font-family="Inter, Arial, sans-serif">
        <line x1="2" y1="102" x2="1104" y2="102" stroke="${LN}" stroke-width="1.5"/>
        <polygon points="1114,102 1103,96.5 1103,107.5" fill="${LN}"/>
        <path d="M45 76 V102" stroke="${LN}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M1058 76 V102" stroke="${LN}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        ${connectors}
        <circle cx="45" cy="102" r="5" fill="${DOT}"/>
        <circle cx="1058" cy="102" r="5" fill="${DOT}"/>
        ${pill(45, 86, "Start")}
        ${pill(367.5, 150, "While editing", "edit", (opts && "editBg" in opts) ? opts.editBg : (simple ? GREEN : null))}
        ${pill(905, 150, "Review changes", "review", (opts && "reviewBg" in opts) ? opts.reviewBg : (simple ? GREEN : null))}
        ${pill(1058, 104, "Publish")}
      </svg>`;
}

function optionLogo(k) {
  if (k === "figma") return `<svg class="oc__logo" viewBox="0 0 38 57" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff"/></svg>`;
  if (k === "github") return `<svg class="oc__logo" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#181717" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;
  return `<svg class="oc__logo oc__logo--html" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="6" width="108" height="74" rx="9" fill="#fff" stroke="var(--indigo-700)" stroke-width="2.6"/>
    <path d="M6 24h108" stroke="var(--indigo-700)" stroke-width="2.6"/>
    <circle cx="16" cy="15" r="2.3" fill="var(--indigo-700)"/><circle cx="25" cy="15" r="2.3" fill="var(--indigo-700)"/><circle cx="34" cy="15" r="2.3" fill="var(--indigo-700)"/>
    <rect x="16" y="33" width="88" height="13" rx="3.5" fill="var(--indigo-200)"/>
    <rect x="16" y="54" width="26" height="18" rx="3.5" fill="var(--fuchsia-200)"/>
    <rect x="47" y="54" width="26" height="18" rx="3.5" fill="var(--fuchsia-200)"/>
    <rect x="78" y="54" width="26" height="18" rx="3.5" fill="var(--fuchsia-200)"/>
    <path d="M60 80v9" stroke="var(--indigo-700)" stroke-width="2.6"/>
    <rect x="48" y="90" width="24" height="5" rx="2.5" fill="var(--indigo-700)"/>
  </svg>`;
}

function slideInnerHTML(s) {
  switch (s.layout) {
    case "hero":
      return `<div class="l-hero__text">
          <h1 class="s-h1">${esc(s.h)}</h1>
          <div class="slide__spacer"></div>
          ${s.body ? `<p class="s-body s-body--wide">${esc(s.body)}</p>` : ""}
          ${s.meta ? `<dl class="hero-meta">${s.meta.map(m => `<div class="hero-meta__row"><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("")}</dl>` : ""}
        </div>
        <div class="l-hero__media${s.video ? " l-hero__media--framed" : ""}"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${
          s.video
            ? `<video autoplay muted loop playsinline><source src="${s.video}.webm" type="video/webm"><source src="${s.video}.mp4" type="video/mp4"></video>`
            : mediaImg(s.img)
        }</div>`;

    case "metric":
      return `<div class="slide__spacer"></div>
        <div class="l-metric__num">${esc(s.num)}</div>
        <p class="l-metric__label">${esc(s.label)}</p>
        ${s.support ? `<p class="l-metric__support">${esc(s.support)}</p>` : ""}
        ${s.list ? liList(s.list) : ""}
        ${s.placeholder ? `<span class="placeholder-chip">${esc(s.placeholder)}</span>` : ""}
        <div class="slide__spacer"></div>`;

    case "split":
      return `<div>
          ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : s.tag ? `<span class="s-tag">${esc(s.tag)}</span>` : ""}
          <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${esc(s.h)}</h2>
          ${s.body ? `<p class="s-body s-body--wide" style="margin-top:16px">${esc(s.body)}</p>` : ""}
          ${s.list ? liList(s.list) : ""}
          ${s.callout ? `<p class="s-callout">${esc(s.callout)}</p>` : ""}
        </div>
        ${s.quotes ? `<div class="sp-quotes">${s.quotes.map(q => `<p class="sp-quote${q.big ? " sp-quote--lg" : " sp-quote--sm"}">${esc(q.t)}</p>`).join("")}</div>` :
        `<div class="l-split__col${s.caption ? " l-split__col--cap" : ""}"><div class="l-split__media${s.videoPlain && !s.contain ? " l-split__media--wide" : ""}${s.contain ? " l-split__media--contain" : ""}${s.focus === "tl" ? " l-split__media--focus-tl" : ""}"${(s.mediaBg || s.mediaPad) ? ` style="${s.mediaBg ? `background:${s.mediaBg};` : ""}${s.mediaPad ? `padding:${s.mediaPad};` : ""}"` : ""}>${
          s.video
            ? `<div class="pf-zoom"><video autoplay loop muted playsinline${s.speed ? ` data-speed="${s.speed}"` : ""}><source src="${s.video}.webm" type="video/webm"><source src="${s.video}.mp4" type="video/mp4"></video></div>`
            : s.videoPlain
              ? `<video class="pf-plain" autoplay loop muted playsinline${s.speed ? ` data-speed="${s.speed}"` : ""}${s.videoClip ? ` style="clip-path: inset(${s.videoClip} round 8px)"` : s.zoom ? ` style="transform:scale(${s.zoom}) translateY(-2.5%);transform-origin:top center"` : ""}><source src="${s.videoPlain}.webm" type="video/webm"><source src="${s.videoPlain}.mp4" type="video/mp4"></video>`
              : s.realMedia
                ? (s.imgSwap
                    ? `<div class="fig-reveal is-step-0"><img class="fig-reveal__img fig-reveal__old" src="${s.img}" alt=""><img class="fig-reveal__img fig-reveal__new" src="${s.imgSwap}" alt=""></div>`
                    : `<img src="${s.img}" alt="">`)
                : mediaImg(s.img)
        }</div>${s.caption ? `<p class="l-split__cap">${esc(s.caption)}</p>` : ""}</div>`}`;

    case "statquote":
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${esc(s.h)}</h2>
        <div class="sq-row">
          <div class="st3-card sq-stat">
            <div class="st3-num${s.stat && s.stat.red ? " st3-num--red" : ""}">${esc(s.stat ? s.stat.num : "")}</div>
            ${s.stat && s.stat.desc ? `<p class="st3-desc">${esc(s.stat.desc)}</p>` : ""}
          </div>
          <div class="sp-quotes">${(s.quotes || []).map(q => `<p class="sp-quote${q.big ? " sp-quote--lg" : " sp-quote--sm"}">${esc(q.t)}</p>`).join("")}</div>
        </div>`;

    case "annotate": {
      const a = s.anno || {};
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${esc(s.h)}</h2>
        <div class="ann-row${s.revealAnno ? " ann-row--reveal is-step-0" : ""}">
          <div class="ann-media"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}><img src="${s.img}" alt=""></div>
          <span class="ann-dot" style="top:${a.dotTop || "26%"};left:${a.dotLeft || "30%"}"></span>
          <span class="ann-line" style="top:${a.dotTop || "26%"};left:${a.dotLeft || "30%"}"></span>
          <div class="ann-text">
            <p class="ann-title">${esc(a.title || "")}</p>
            <p class="ann-desc">${esc(a.text || "")}</p>
          </div>
          ${s.revealAnno ? `<span class="ann-hint">Click to reveal →</span>` : ""}
        </div>`;
    }

    case "stat3": {
      const st3Title = s.hDim && s.h.includes(s.hDim)
        ? `${esc(s.h.slice(0, s.h.indexOf(s.hDim)))}<span class="st3-tail">${esc(s.hDim)}</span>`
        : esc(s.h);
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${st3Title}</h2>
        <div class="st3-grid${s.cardBuild ? " st3-grid--build" : ""}">
          ${(s.stats || []).map((st, ci) => `<div class="st3-card"${s.cardBuild ? ` data-card-idx="${ci}"` : ""}>
            <div class="st3-num${st.red ? " st3-num--red" : ""}">${esc(st.num)}</div>
            <p class="st3-desc">${esc(st.desc)}</p>
          </div>`).join("")}
        </div>
        ${s.quotesOverlay ? `<div class="st3-overlay">${s.quotesOverlay.map((q, qi) => `<p class="st3-oquote st3-oq-${qi}${q.sm ? " st3-oquote--sm" : " st3-oquote--lg"}">${esc(q.t)}</p>`).join("")}</div>` : ""}`;
    }

    case "impact":
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>
        <div class="impact-grid${s.cols3 ? " impact-grid--three" : ""}">
          ${(s.cards || []).map(c => `<div class="impact-card">
            <div class="impact-num${c.green ? " impact-num--green" : ""}">${esc(c.num)}${c.unit ? `<span class="impact-unit">${esc(c.unit)}</span>` : ""}</div>
            ${c.lead ? `<p class="impact-lead">${esc(c.lead)}</p>` : ""}
            ${c.sub ? `<p class="impact-sub">${esc(c.sub)}</p>` : ""}
          </div>`).join("")}
        </div>`;

    case "statcols":
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${s.h ? `<h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>` : ""}
        <div class="stcols">
          ${(s.cards || []).map(c => `<div class="stcol">
            <p class="stcol__desc">${esc(c.lead)}</p>
            <div class="stcol__btm">
              <div class="stcol__num${c.green ? " stcol__num--green" : ""}">${c.numRed ? `<span class="stcol__num--red">${esc(c.num)}</span>` : esc(c.num)}${c.num2 ? `<br>${esc(c.num2).replace(/^(→)/, '<span class="stcol__arrow">$1</span>')}` : ""}</div>
              ${c.sub ? `<p class="stcol__sub">${esc(c.sub)}</p>` : ""}
            </div>
          </div>`).join("")}
        </div>`;

    case "figlist":
      if (s.figSide) {
        return `<div class="fl-cols">
          <div class="fl-cols__left">
            ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${esc(s.h)}</h2>
            <ol class="fl-list fl-list--bottom">
              ${(s.points || []).map((p, i) => `<li><span class="fl-num">${i + 1}</span><span class="fl-txt">${esc(p)}</span></li>`).join("")}
            </ol>
          </div>
          <div class="fl-media"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${s.realMedia ? `<img src="${s.img}" alt="">` : mediaImg(s.img)}</div>
        </div>`;
      }
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body s-body--wide" style="margin-top:16px">${esc(s.body)}</p>` : ""}
        <div class="fl-row${s.leftItems ? " fl-row--3" : ""}">
          ${s.leftItems ? `<div class="fl-cap">
            ${s.leftTitle ? `<p class="fl-cap__title">${esc(s.leftTitle)}</p>` : ""}
            <ul class="fl-cap__list">${s.leftItems.map(it => `<li>${esc(it)}</li>`).join("")}</ul>
          </div>` : ""}
          <div class="fl-media${s.imgSwap ? " fig-reveal is-step-0" : ""}"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${
            s.imgSwap
              ? `<div class="fig-reveal__frame"><img class="fig-reveal__img fig-reveal__old" src="${s.img}" alt=""><img class="fig-reveal__img fig-reveal__new" src="${s.imgSwap}" alt=""></div>`
              : (s.realMedia ? `<img src="${s.img}" alt="">` : mediaImg(s.img))
          }</div>
          <ol class="fl-list">
            ${(s.points || []).map((p, i) => `<li><span class="fl-num">${i + 1}</span><span class="fl-txt">${esc(p)}</span></li>`).join("")}
          </ol>
        </div>`;

    case "figure": {
      if (s.figBuild) {
        const dim = s.hDim || "";
        const di = dim ? s.h.indexOf(dim) : -1;
        const titleHtml = di >= 0
          ? `${esc(s.h.slice(0, di)).replace(/\s+$/, "")}<br><span class="fig-dim">${esc(s.h.slice(di))}</span>`
          : esc(s.h);
        return `<div class="fig-build is-step-0">
          <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${titleHtml}</h2>
          <div class="l-figure__media l-figure__media--figbuild fig-zoom"${s.imgStep0Bg ? ` style="background:${s.imgStep0Bg}"` : ""}>
            <div class="fig-zoom__inner">
              <img class="fig-img fig-img--b" src="${s.img}" alt="">
              <img class="fig-img fig-img--a" src="${s.imgStep0 || s.img}" alt="">
            </div>
          </div>
          ${s.step0Cap ? `<p class="fig-cap0"><span class="cols-cap__t">${esc(s.step0Cap)}</span></p>` : ""}
          ${s.caps ? `<div class="fig-caps">${s.caps.map((c, i) => `<div class="fig-cap" data-cap="${i}"><span class="cols-cap__t">${esc(c.t)}</span>${c.sub ? `<span class="cols-cap__s">${esc(c.sub)}</span>` : ""}</div>`).join("")}</div>` : ""}
        </div>`;
      }
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body${s.bodyWide ? " s-body--full" : ""}" style="margin-top:16px">${esc(s.body)}</p>` : ""}
        ${chipRow(s.chips)}
        ${s.imgSeq
          ? `<div class="l-figure__media figseq ${s.fullWidth ? "l-figure__media--fullwidth" : "l-figure__media--bg"}${s.tightMedia ? " l-figure__media--tight" : ""}"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}><img class="figseq__img" src="${s.imgSeq[0]}" data-seq='${JSON.stringify(s.imgSeq)}' alt=""></div>`
          : s.revealSwap
          ? `<div class="l-figure__media l-figure__media--bg fig-reveal is-step-0${s.revealInstant ? " fig-reveal--instant" : ""}"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>
              <div class="fig-reveal__frame">
                <img class="fig-reveal__img fig-reveal__old" src="${s.imgOld}" alt="">
                <img class="fig-reveal__img fig-reveal__new" src="${s.img}" alt="">
              </div>
              ${s.desc ? `<div class="fig-reveal__desc"><span>${esc(s.desc)}</span></div>` : ""}
            </div>`
          : `<div class="l-figure__media${s.realMedia ? " l-figure__media--real" : ""}${s.contain ? " l-figure__media--contain" : ""}${s.scrollX ? " l-figure__media--scrollx" : ""}${s.mediaBg ? " l-figure__media--bg" : ""}${s.noBorder ? " l-figure__media--noborder" : ""}${s.fullWidth ? " l-figure__media--fullwidth" : ""}"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${s.realMedia ? `<img src="${s.img}" alt="">` : mediaImg(s.img)}</div>`}
        ${s.caps ? `<div class="fig-caps">${s.caps.map(c => `<div class="fig-cap"><span class="cols-cap__t">${esc(c.t)}</span>${c.sub ? `<span class="cols-cap__s">${esc(c.sub)}</span>` : ""}</div>`).join("")}</div>` : ""}`;
    }

    case "bento": {
      const cell = (o) => o && o.video
        ? `<video autoplay loop muted playsinline${o.speed ? ` data-speed="${o.speed}"` : ""}><source src="${o.video}.webm" type="video/webm"><source src="${o.video}.mp4" type="video/mp4"></video>`
        : o && o.img
          ? `<img src="${o.img}" alt="">`
          : mediaImg();
      const md = s.media || [];
      return `<h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body" style="margin-top:14px;max-width:none">${esc(s.body)}</p>` : ""}
        <div class="bento-grid">
          <div class="bento-item bento-item--a">${cell(md[0])}</div>
          <div class="bento-item bento-item--b">${cell(md[1])}</div>
          <div class="bento-item bento-item--c">${cell(md[2])}</div>
        </div>`;
    }

    case "reframe":
      return `<div class="reframe">
          ${s.eyebrow ? `<p class="s-eyebrow reframe__eyebrow">${esc(s.eyebrow)}</p>` : ""}
          <p class="reframe__from">${esc(s.from).replace(/\n/g, "<br>")}</p>
          <div class="reframe__arrow" aria-hidden="true">↓</div>
          <p class="reframe__to">${esc(s.to).replace(/\n/g, "<br>")}</p>
        </div>`;

    case "learn": {
      const md = s.media || {};
      const leftMedia = md.video
        ? `<video autoplay loop muted playsinline><source src="${md.video}.webm" type="video/webm"><source src="${md.video}.mp4" type="video/mp4"></video>`
        : s.realMedia ? `<img src="${md.img}" alt="">` : mediaImg(md.img);
      return `<div class="learn">
          <figure class="learn__left">
            <div class="learn__media">${leftMedia}</div>
            ${md.step ? `<p class="tcard__title">${esc(md.step)}</p>` : ""}
            ${md.text ? `<p class="tcard__text">${esc(md.text)}</p>` : ""}
          </figure>
          <div class="learn__right">
            ${s.points.map(p => `<div class="learn__point">
              <p class="learn__label">${esc(p.label)}</p>
              <p class="learn__statement">${esc(p.text)}</p>
            </div>`).join("")}
          </div>
        </div>`;
    }

    case "compare2": {
      const spd = (o) => o.speed ? ` data-speed="${o.speed}"` : "";
      const zst = (o) => (typeof o.zoom === "number") ? ` style="transform:scale(${o.zoom});transform-origin:center"` : "";
      const m = (o) => o.videoPlain
        ? `<video autoplay loop muted playsinline${spd(o)}${zst(o)}><source src="${o.videoPlain}.webm" type="video/webm"><source src="${o.videoPlain}.mp4" type="video/mp4"></video>`
        : o.video
          ? `<video autoplay loop muted playsinline${spd(o)}${zst(o)}><source src="${o.video}.webm" type="video/webm"><source src="${o.video}.mp4" type="video/mp4"></video>`
          : o.img
            ? `<img src="${o.img}" alt=""${zst(o)}>`
            : mediaImg();
      const sub = (o) => o.overlay ? `<div class="cmp2__media cmp2__sub">${m(o.overlay)}</div>` : "";
      const mediaBlock = (o) => {
        if (o.list) return `<ol class="numlist" style="--num-color:${o.color || "#D80027"}">${o.list.map((t, i) => `<li><span class="numlist__n">${i + 1}</span><span>${esc(t)}</span></li>`).join("")}</ol>`;
        if (o.table) return `<div class="cmp2__table"><table class="dtable"><thead><tr>${o.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${o.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        const zoom = o.zoom === true ? " cmp2__media--zoom" : "";
        const styles = `${o.bg ? `background:${o.bg};` : ""}${o.pad ? `padding:${o.pad};` : ""}`;
        const bg = styles ? ` style="${styles}"` : "";
        return o.toggle
          ? `<div class="cmp2__media cmp2--toggle${zoom}"${bg}><div class="cmp2__base">${m(o)}</div><div class="cmp2__alt">${m(o.toggle)}</div></div>`
          : `<div class="cmp2__media${zoom}"${bg}>${m(o)}</div>`;
      };
      const cap = (o) => o.label ? `<figcaption class="cmp2__cap"><span class="cmp2__cap-t">${esc(o.label)}</span>${o.labelSub ? `<span class="cmp2__cap-s">${esc(o.labelSub)}</span>` : ""}</figcaption>` : "";
      const hasToggle = s.left.toggle || s.right.toggle;
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : s.tag ? `<span class="s-tag">${esc(s.tag)}</span>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body s-body--wide" style="margin-top:12px">${esc(s.body)}</p>` : ""}
        ${chipRow(s.chips, s.chipStories, s.chipImages)}
        <div class="cmp2${s.anim === "cover" ? " cmp2--cover" : ""}${hasToggle ? " cmp2--toggle-sync" : ""}${s.fill ? " cmp2--fill" : ""}${s.frame ? " cmp2--frame" : ""}${s.framePadY ? " cmp2--pad-y" : ""}${s.big ? " cmp2--big" : ""}${s.cmpBg ? " cmp2--panel" : ""}"${s.cmpBg ? ` style="background:${s.cmpBg}"` : ""}${hasToggle ? ` title="Click to switch"` : ""}>
          <figure class="cmp2__item">
            ${s.chipStories
              ? `<div class="chip-swap__main">${mediaBlock(s.left)}</div><div class="chip-swap__story" data-chip-story hidden></div>`
              : `${mediaBlock(s.left)}${sub(s.left)}${cap(s.left)}`}
          </figure>
          ${s.noArrow ? "" : `<div class="cmp2__arrow" aria-hidden="true">→</div>`}
          <figure class="cmp2__item">
            ${mediaBlock(s.right)}
            ${sub(s.right)}
            ${cap(s.right)}
          </figure>
        </div>`;
    }

    case "cols": {
      const colCell = (o) => {
        if (o.list) return `<ol class="numlist" style="--num-color:${o.color || "#D80027"}">${o.list.map((t, i) => `<li><span class="numlist__n">${i + 1}</span><span>${esc(t)}</span></li>`).join("")}</ol>`;
        const inner = o.videoPlain
          ? (o.controls
              ? `<video controls muted playsinline preload="metadata"><source src="${o.videoPlain}.webm" type="video/webm"><source src="${o.videoPlain}.mp4" type="video/mp4"></video>`
              : `<video autoplay loop muted playsinline${o.speed ? ` data-speed="${o.speed}"` : ""}><source src="${o.videoPlain}.webm" type="video/webm"><source src="${o.videoPlain}.mp4" type="video/mp4"></video>`)
          : o.video
            ? `<video autoplay loop muted playsinline${o.speed ? ` data-speed="${o.speed}"` : ""}><source src="${o.video}.webm" type="video/webm"><source src="${o.video}.mp4" type="video/mp4"></video>`
            : o.img
              ? (o.seq
                  ? `<img class="js-toggle-seq" src="${o.img}" data-seq='${JSON.stringify([o.img, ...o.seq])}' alt="" title="Click to switch" style="cursor:pointer">`
                  : o.img2
                    ? `<img class="js-toggle-img" src="${o.img}" data-a="${o.img}" data-b="${o.img2}" alt="" title="Click to switch" style="cursor:pointer">`
                    : `<img src="${o.img}" alt="">`)
              : mediaImg();
        return `<div class="cols__media"${o.bg ? ` style="background:${o.bg}"` : ""}>${inner}</div>`;
      };
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body s-body--wide" style="margin-top:12px">${esc(s.body)}</p>` : ""}
        ${chipRow(s.chips)}
        <div class="cols-row${s.bigMedia ? " cols-row--big" : ""}" style="grid-template-columns:${s.colTemplate || `repeat(${s.cols.length}, 1fr)`}">
          ${s.cols.map(c => `<div class="cols-col">${colCell(c)}${
            c.from
              ? `<p class="cols-reframe">${c.tag ? `<span class="cols-reframe__tag">${esc(c.tag)}</span><span class="cols-reframe__dot"> · </span>` : ""}<span class="cols-reframe__from">${esc(c.from)}</span><span class="cols-reframe__arrow" aria-hidden="true"> → </span><span class="cols-reframe__to">${esc(c.to)}</span></p>`
              : c.caption ? `<p class="cols-cap"><span class="cols-cap__t">${esc(c.caption)}</span>${c.sub ? `<span class="cols-cap__s">${esc(c.sub)}</span>` : ""}</p>` : ""
          }</div>`).join("")}
        </div>`;
    }

    case "userresult": {
      const attrEsc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      const users = s.usersChips
        ? (s.users || []).map(u => `<li class="ur-chip${s.chipInteractive ? " chip--user" : ""}"${s.chipInteractive ? ` data-name="${attrEsc(u.name)}" data-story="${attrEsc(u.story || "")}"${u.img ? ` data-img="${attrEsc(u.img)}"` : ""} role="button" tabindex="0"` : ""}><span class="chip-emoji" aria-hidden="true">${CHIP_EMOJI[u.name] || "•"}</span><span>${esc(u.name)}</span></li>`).join("")
        : (s.users || []).map(u => `<li class="ur-user">
          <span class="ur-user__ico" aria-hidden="true">${CHIP_EMOJI[u.name] || "•"}</span>
          <span class="ur-user__txt"><span class="ur-user__name">${esc(u.name)}</span><span class="ur-user__desc">${esc(u.desc)}</span></span>
        </li>`).join("");
      const risks = (s.risks || []).map(r => r.num
        ? `<li class="ur-risk ur-risk--big">
          <span class="ur-risk__num">${esc(r.num)}</span>
          <span class="ur-risk__label">${esc(r.label)}</span>
          ${r.sub ? `<span class="ur-risk__sub">${esc(r.sub)}</span>` : ""}
        </li>`
        : `<li class="ur-risk">
          <span class="ur-risk__ico" aria-hidden="true">${r.icon || "•"}</span>
          <span class="ur-risk__txt"><span class="ur-risk__label">${esc(r.label)}</span><span class="ur-risk__desc">${esc(r.desc)}</span></span>
        </li>`).join("");
      const media = s.video
        ? `<video autoplay loop muted playsinline${s.speed ? ` data-speed="${s.speed}"` : ""}><source src="${s.video}.webm" type="video/webm"><source src="${s.video}.mp4" type="video/mp4"></video>`
        : `<img src="${s.img}" alt="">`;
      const lbl = s.colLabels || [];
      const head = (i) => lbl[i] ? `<p class="ur-eyebrow">${esc(lbl[i])}</p>` : "";
      const arrow = `<div class="ur-arrow" aria-hidden="true">→</div>`;
      const usersCol = `<div class="ur-col" data-col="0">${head(0)}<ul class="${s.usersChips ? "ur-chips" : "ur-users"}">${users}</ul></div>`;
      const featureList = s.features
        ? `<ol class="numlist numlist--sm" style="--num-color:${s.featuresColor || "#D80027"}">${s.features.map((t, i) => `<li><span class="numlist__n">${i + 1}</span><span>${esc(t)}</span></li>`).join("")}</ol>`
        : "";
      const mediaCol = `<div class="ur-col" data-col="1">${head(1)}<div class="ur-workspace${s.mediaCenter ? " ur-workspace--center" : ""}"><div class="ur-media${s.revealImg ? " ur-media--reveal" : ""}"${s.chipInteractive && s.img ? ` data-default-img="${attrEsc(s.img)}"` : ""}${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${media}</div>${(featureList || s.chipInteractive) ? `<div class="ur-side">${featureList ? `<div class="ur-features">${featureList}</div>` : ""}${s.chipInteractive ? `<div class="ur-story" data-chip-user-story hidden></div>` : ""}</div>` : ""}</div>${s.mediaCaption ? `<p class="ur-mediacap">${esc(s.mediaCaption)}</p>` : ""}</div>`;
      const risksCol = `<div class="ur-col" data-col="2">${head(2)}<ul class="ur-risks${s.risksBig ? " ur-risks--big" : ""}">${risks}</ul>${s.risksFoot ? `<p class="ur-risks__foot">${esc(s.risksFoot)}</p>` : ""}</div>`;
      const titleCls = `s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}`;
      const dimIdx = s.hDim ? s.h.indexOf(s.hDim) : -1;
      const hHtml = dimIdx >= 0
        ? `${esc(s.h.slice(0, dimIdx))}<span class="ur3-dim">${esc(s.h.slice(dimIdx))}</span>`
        : esc(s.h);
      const title = `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="${titleCls}">${hHtml}</h2>
        ${s.sub ? `<p class="s-body s-body--wide" style="margin-top:12px">${esc(s.sub)}</p>` : ""}`;
      // build mode: step 0 shows [users → workspace], step 1 shows [workspace → cost]
      if (s.build) {
        const t0 = `<h2 class="${titleCls} ur-title" data-step="0">${esc(s.h)}</h2>`;
        const t1 = `<h2 class="${titleCls} ur-title" data-step="1">${esc(s.hStep1 || s.h)}</h2>`;
        const subEl = s.sub ? `<p class="s-body s-body--wide" style="margin-top:12px">${esc(s.sub)}</p>` : "";
        return `<div class="ur-build is-step-0">
          ${t0}${t1}${subEl}
          <div class="ur-grid ur-grid--build">
            ${usersCol}
            <div class="ur-arrow" data-arrow="0" aria-hidden="true">→</div>
            ${mediaCol}
            <div class="ur-arrow" data-arrow="1" aria-hidden="true">→</div>
            ${risksCol}
          </div>
        </div>`;
      }
      // compose only the columns that aren't hidden, with arrows between them
      const colDefs = [
        !s.hideUsers && { el: usersCol, w: s.usersChips ? "0.8fr" : "1fr" },
        !s.hideMedia && { el: mediaCol, w: s.features ? "1.6fr" : (s.mediaNarrow ? "0.95fr" : "1.3fr") },
        !s.hideRisks && { el: risksCol, w: s.mediaNarrow ? "1.15fr" : "0.9fr" }
      ].filter(Boolean);
      const parts = [], widths = [];
      colDefs.forEach((c, idx) => {
        if (idx > 0) { parts.push(arrow); widths.push("auto"); }
        parts.push(c.el); widths.push(c.w);
      });
      if (s.titleLeft) {
        return `<div class="ur-grid ur-grid--titleleft" style="grid-template-columns:${s.titleColW || "0.85fr"} ${widths.join(" ")}">
          <div class="ur-col ur-titlecol">${title}</div>
          ${parts.join("")}
        </div>
        ${s.revealImg ? `<div class="ur-overlay"><img class="ur-overlay__img" src="${s.revealImg}" alt=""></div>` : ""}`;
      }
      return `${title}
        <div class="ur-grid${s.pushIn ? " ur-grid--push" : ""}" style="grid-template-columns:${s.colTemplate || widths.join(" ")}">
          ${parts.join("")}
        </div>
        ${s.revealImg ? `<div class="ur-overlay"><img class="ur-overlay__img" src="${s.revealImg}" alt=""></div>` : ""}`;
    }

    case "matrix3": {
      const dirs = s.dirs || [];
      const media = (o) => o.video
        ? `<video autoplay loop muted playsinline${o.speed ? ` data-speed="${o.speed}"` : ""}><source src="${o.video}.webm" type="video/webm"><source src="${o.video}.mp4" type="video/mp4"></video>`
        : o.img ? `<img src="${o.img}" alt="">` : mediaImg();
      const flag = (v, letter) => {
        const cls = v === "partial" ? "is-partial" : v ? "is-yes" : "is-no";
        const mark = v === "partial" ? "–" : v ? "✓" : "✗";
        return `<span class="mx3__flag ${cls}">${letter} ${mark}</span>`;
      };
      const labels = s.rowLabels;
      const showLabels = Array.isArray(labels) && labels.length > 0;
      const tpl = showLabels ? `${s.gutter || "150px"} repeat(${dirs.length}, 1fr)` : `repeat(${dirs.length}, 1fr)`;
      const gut = (i) => showLabels ? `<div class="mx3__rowlabel">${esc(labels[i] || "")}</div>` : "";
      const dirName = (d) => `${d.label ? esc(d.label) : ""}${d.label && d.name ? " · " : ""}${d.name ? `<span class="mx3__name">${esc(d.name)}</span>` : ""}`;
      const techBlock = (d) => (d.constraint || d.tradeoff)
        ? `${d.constraint ? `<p class="mx3__tech-line"><span class="mx3__tech-k">Constraint:</span> ${esc(d.constraint)}</p>` : ""}${d.tradeoff ? `<p class="mx3__tech-line"><span class="mx3__tech-k">Trade-off:</span> ${esc(d.tradeoff)}</p>` : ""}`
        : esc(d.tech || "");
      // per-direction expanded detail (info left, bigger media right, next-direction link under the image)
      const detail = (d, idx) => {
        const isLast = idx === dirs.length - 1;
        const nd = dirs[idx + 1];
        const nextBtn = isLast
          ? `<button class="mx3-detail__next" data-mx-all>See all directions <span aria-hidden="true">→</span></button>`
          : `<button class="mx3-detail__next" data-mx-next="${idx + 1}">${nd.label ? esc(nd.label) : "Direction " + (idx + 2)}${nd.name ? ` · <span class="mx3__name">${esc(nd.name)}</span>` : ""} <span aria-hidden="true">→</span></button>`;
        return `<div class="mx3-detail" data-detail="${idx}" hidden>
          <div class="mx3-detail__info">
            ${(d.label || d.name) ? `<p class="mx3__dir mx3-detail__dir">${dirName(d)}</p>` : ""}
            <div class="mx3-detail__flags">${flag(d.a, "Problem A")}${flag(d.b, "Problem B")}</div>
            <div class="mx3-detail__tech">${techBlock(d)}</div>
          </div>
          <div class="mx3-detail__right">
            <div class="mx3-detail__media"${d.bg ? ` style="background:${d.bg}"` : ""}>${media(d)}</div>
            ${nextBtn}
          </div>
        </div>`;
      };
      return `<h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h).replace(/\n/g, "<br>")}</h2>
        ${s.sub ? `<p class="s-body s-body--wide" style="margin-top:12px">${esc(s.sub)}</p>` : ""}
        <div class="mx3-wrap">
          <div class="mx3" style="grid-template-columns:${tpl}">
            ${gut(-1)}
            ${dirs.map((d, idx) => `<div class="mx3__col mx3__col--click" data-dir="${idx}" role="button" tabindex="0">${(d.label || d.name) ? `<p class="mx3__dir">${dirName(d)}</p>` : ""}<div class="mx3__media"${d.bg ? ` style="background:${d.bg}"` : ""}>${media(d)}</div></div>`).join("")}
            ${gut(0)}
            ${dirs.map(d => `<div class="mx3__cell mx3__solve">${flag(d.a, "Problem A")}${flag(d.b, "Problem B")}</div>`).join("")}
            ${gut(1)}
            ${dirs.map(d => `<div class="mx3__cell mx3__tech">${techBlock(d)}</div>`).join("")}
          </div>
          ${dirs.map((d, idx) => detail(d, idx)).join("")}
        </div>`;
    }

    case "toggle":
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body s-body--wide" style="margin-top:14px">${esc(s.body)}</p>` : ""}
        <div class="toggle-media${s.mediaLeft ? " toggle-media--left" : ""}${s.mediaFull ? " toggle-media--full" : ""}${s.mediaSquare ? " toggle-media--square" : ""}${s.mediaCover ? " toggle-media--cover" : ""}${s.bgFull ? " toggle-media--bgfull" : ""}"${s.bgFull && s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>
          ${s.sequence
            ? `<img class="toggle-img js-toggle-seq" src="${s.img}" data-seq='${JSON.stringify([s.img, ...s.sequence])}' alt="" title="Click to reveal">`
            : s.dissolve && s.img2
            ? `<div class="toggle-dissolve js-toggle-dissolve" title="Click to switch"${!s.bgFull && s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>
                 <img class="toggle-dissolve__a" src="${s.img}" alt="">
                 <img class="toggle-dissolve__b" src="${s.img2}" alt="">
               </div>`
            : s.img2
              ? `<img class="toggle-img js-toggle-img" src="${s.img}" data-a="${s.img}" data-b="${s.img2}" alt="" title="Click to switch layout"${!s.bgFull && s.mediaBg ? ` style="background:${s.mediaBg};padding:20px"` : ""}>`
              : `<img class="toggle-img" src="${s.img}" alt=""${!s.bgFull && s.mediaBg ? ` style="background:${s.mediaBg};padding:20px"` : ""}>`}
        </div>
        ${s.caption ? `<p class="toggle-caption">${esc(s.caption)}</p>` : ""}`;

    case "mediacols":
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${s.h ? `<h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>` : ""}
        <div class="mc-media${s.bigImg ? " mc-media--big" : ""}${s.mediaInset ? " mc-media--inset" : ""}">${
          s.video
            ? `<video autoplay loop muted playsinline><source src="${s.video}.webm" type="video/webm"><source src="${s.video}.mp4" type="video/mp4"></video>`
            : `<img src="${s.img}" alt="">`
        }</div>
        ${(s.cols && s.cols.length) ? `<div class="mc-cols${s.bigImg ? " mc-cols--tight" : ""}">
          ${s.cols.map(c => `<div class="mc-col">
            <h3 class="mc-col__title">${esc(c.t)}</h3>
            ${c.desc ? `<p class="mc-col__desc">${esc(c.desc)}</p>` : ""}
          </div>`).join("")}
        </div>` : ""}`;

    case "duo":
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2${s.titleSm ? " s-h2--sm" : ""}${s.titleFull ? " s-h2--full" : ""}">${esc(s.h)}</h2>
        <div class="duo-grid${s.revealB ? " duo-grid--reveal is-step-0" : ""}">
          ${s.cols.map((c, ci) => `<div class="duo-col${s.revealB && ci === 1 ? " duo-col--reveal" : ""}">
            <div class="duo-media"${c.pad ? ` style="padding:${c.pad}"` : ""}>${
              c.video
                ? `<div class="pf-zoom"><video autoplay loop muted playsinline><source src="${c.video}.webm" type="video/webm"><source src="${c.video}.mp4" type="video/mp4"></video></div>`
                : c.videoPlain
                  ? `<video class="pf-plain" autoplay loop muted playsinline><source src="${c.videoPlain}.webm" type="video/webm"><source src="${c.videoPlain}.mp4" type="video/mp4"></video>`
                  : c.img
                    ? `<img src="${c.img}" alt="">`
                    : mediaImg()
            }</div>
            ${c.tag ? `<span class="s-tag">${esc(c.tag)}</span>` : ""}
            ${c.title ? `<p class="duo-title">${esc(c.title)}</p>` : ""}
            ${c.desc ? `<p class="duo-desc">${esc(c.desc)}</p>` : ""}
          </div>`).join("")}
          ${s.revealB ? `<div class="duo-arrow" aria-hidden="true">
            <svg class="duo-arrow__line" viewBox="0 0 345 40" preserveAspectRatio="none" fill="none"><path d="M4 20 H338" stroke="currentColor" stroke-width="1.4"/><path d="M326 13 L339 20 L326 27" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span class="duo-arrow__badge">CLICK</span>
          </div>` : ""}
        </div>`;

    case "twoup":
      return `<h2 class="s-h2">${esc(s.h)}</h2>
        ${s.lead ? `<p class="s-body s-body--wide" style="margin-top:14px">${esc(s.lead)}</p>` : ""}
        <div class="ts-grid">
          ${s.cols.map(c => `<div class="l-col">
            <div class="l-col__k">${c.n ? `<span class="l-col__num">${esc(c.n)}</span>` : ""}<h3 class="l-col__title">${esc(c.t)}</h3></div>
            ${c.desc ? `<p class="l-col__desc">${esc(c.desc)}</p>` : ""}
            ${c.list ? liList(c.list) : ""}
            ${c.img ? `<div class="l-col__media">${mediaImg(c.img)}</div>` : ""}
          </div>`).join("")}
        </div>
        ${s.foot ? `<p class="s-foot">${esc(s.foot)}</p>` : ""}`;

    case "threeup": {
      const hasMedia = s.cards.some(c => c.img || c.video || c.ph);
      const cardMedia = (c) => c.video
        ? `<video autoplay loop muted playsinline><source src="${c.video}.webm" type="video/webm"><source src="${c.video}.mp4" type="video/mp4"></video>`
        : c.imgs
          ? c.imgs.map(src => `<img src="${src}" alt="">`).join("")
          : c.ph
          ? `<span class="tcard__ph-lbl">${esc(c.ph)}</span>`
          : s.realMedia
            ? `<img src="${c.img}" alt="">`
            : mediaImg(c.img);
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2">${esc(s.h)}</h2>
        ${s.body ? `<p class="s-body s-body--wide${s.bodyOneLine ? " s-body--oneline" : ""}" style="margin-top:12px">${esc(s.body)}</p>` : ""}
        <div class="tu-grid${hasMedia ? "" : " tu-grid--text"}${s.cards.length === 2 ? " tu-grid--2" : ""}${s.wideMedia ? " tu-grid--wide" : ""}${s.cardBuild ? " tu-grid--build" : ""}">
          ${s.cards.map((c, ci) => `<div class="tcard${c.dim ? " tcard--dim" : ""}"${s.cardBuild ? ` data-card-idx="${ci}"` : ""}>
            ${(c.img || c.video || c.ph || c.imgs) ? `<div class="tcard__media${c.contain ? " tcard__media--contain" : ""}${c.focusTop ? " tcard__media--top" : ""}${c.focusTopLeft ? " tcard__media--topleft" : ""}${c.frame ? " tcard__media--frame" : ""}${c.frameBare ? " tcard__media--bare" : ""}${c.ph ? " tcard__media--ph" : ""}${c.imgs ? " tcard__media--imgs" : ""}"${((c.mediaBg || (c.frame && c.frameBg)) || c.pad) ? ` style="${c.mediaBg ? `background:${c.mediaBg};` : (c.frame && c.frameBg ? `background:${c.frameBg};` : "")}${c.pad ? `padding:${c.pad};` : ""}"` : ""}>${c.frame && !c.frameBare ? `<div class="dframe"><div class="dframe__bar"><i></i><i></i><i></i></div><div class="dframe__view">${cardMedia(c)}</div></div>` : cardMedia(c)}</div>` : ""}
            ${c.step ? `<p class="tcard__step">${esc(c.step)}</p>` : ""}
            ${c.title ? `<h3 class="tcard__title">${esc(c.title)}</h3>` : ""}
            ${c.text ? `<p class="tcard__text">${Array.isArray(c.text) ? c.text.map(esc).join("<br>") : esc(c.text)}</p>` : ""}
            ${c.points ? `<ul class="tcard__pts">${c.points.map(p => `<li><span class="tcard__pt-emoji" aria-hidden="true">${p.emoji}</span><span>${esc(p.text)}</span></li>`).join("")}</ul>` : ""}
          </div>`).join("")}
        </div>
        ${s.foot ? `<p class="s-foot">${esc(s.foot)}</p>` : ""}`;
    }

    case "matrix":
      return `<h2 class="s-h2">${esc(s.h)}</h2>
        <div class="mx-grid">
          <div class="l-matrix__media">${mediaImg(s.img)}</div>
          <div>
            <ul class="chip-list">${s.chips.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
            <p class="principle">${s.principle}</p>
          </div>
        </div>`;

    case "center":
      return `${s.h ? `<h2 class="s-h2" style="text-align:center">${esc(s.h)}</h2>` : ""}
        <h2 class="s-h2 center-text">${esc(s.text)}</h2>
        <div class="center-media"><img src="${s.img}" alt=""></div>`;

    case "chips": {
      const ico = `<svg class="chip-ico" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="8" r="3.6" fill="currentColor"/><path d="M5 19.5c0-3.6 3.1-5.5 7-5.5s7 1.9 7 5.5z" fill="currentColor"/></svg>`;
      const chipsUl = `<ul class="chip-list chip-list--lg${s.img ? " chip-col" : ""}">${s.chips.map(c => `<li>${ico}<span>${esc(c)}</span></li>`).join("")}</ul>`;
      if (s.img) {
        return `<h2 class="s-h2">${esc(s.h)}</h2>
          <div class="chips-split">
            <div class="chips-left">${chipsUl}</div>
            <div class="chips-right">
              <div class="chips-media"><img src="${s.img}" alt=""></div>
              ${s.caption ? `<p class="chips-caption">${esc(s.caption)}</p>` : ""}
            </div>
          </div>`;
      }
      return `<h2 class="s-h2">${esc(s.h)}</h2>
        ${s.lead ? `<p class="s-body s-body--wide" style="margin-top:16px">${esc(s.lead)}</p>` : ""}
        ${chipsUl}`;
    }

    case "flow":
      return `<h2 class="s-h2">${esc(s.h)}</h2>
        ${s.sub ? `<p class="s-body s-body--wide" style="margin-top:16px">${esc(s.sub)}</p>` : ""}
        <div class="flow">
          ${s.nodes.map((n, i) => `<div class="flow__node">${esc(n)}</div>${i < s.nodes.length - 1 ? `<div class="flow__arrow" aria-hidden="true">↓</div>` : ""}`).join("")}
        </div>`;

    case "statement":
      return `<div class="slide__spacer"></div>
        ${s.tag ? (s.plainTag ? `<p class="s-eyebrow">${esc(s.tag)}</p>` : `<span class="s-tag" style="margin-bottom:24px">${esc(s.tag)}</span>`) : ""}
        <p class="l-statement__q${s.full ? " l-statement__q--full" : ""}${s.bigQ ? " l-statement__q--xl" : ""}">${s.q}</p>
        ${(s.subLabel || s.sub) ? `<div class="st-reveal${s.revealSub ? " is-step-0" : ""}"><div class="st-reveal__inner">
          ${s.subLabel ? `<p class="s-eyebrow" style="margin:32px 0 8px">${esc(s.subLabel)}</p>` : ""}
          ${s.sub ? `<p class="l-statement__sub${s.subBig ? " l-statement__sub--q" : ""}">${esc(s.sub)}</p>` : ""}
        </div></div>` : ""}
        ${s.foot ? `<p class="s-foot">${esc(s.foot)}</p>` : ""}
        <div class="slide__spacer"></div>`;

    case "cover": {
      const meta = (s.meta || []).map(m =>
        `<div class="cover__row"><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`
      ).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="cover${s.mediaFull ? " cover--full" : ""}">
          <div class="cover__left">
            <h2 class="intro-h">${s.h}</h2>
            ${s.sub ? `<p class="showcase-sub">${s.sub}</p>` : ""}
            ${meta ? `<dl class="cover__meta">${meta}</dl>` : ""}
          </div>
          <div class="cover__media${s.mediaBg ? " cover__media--solid" : ""}"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${s.video
            ? `<video src="${s.video}" autoplay loop muted playsinline></video>`
            : s.img
            ? `<img src="${s.img}" alt="">`
            : `<span class="ph-tag${/confirm/i.test(s.imgTag || "") ? " ph-tag--confirm" : ""}">${esc(s.imgTag || "FILL IN")}</span><span class="ph-box__txt">${esc(s.imgTxt || "")}</span>`}</div>
        </div>`;
    }

    case "projectcover": {
      const stats = (s.stats || []).map(st =>
        `<div class="pc__stat"><span class="pc__num">${esc(st.num)}</span><span class="pc__lbl">${esc(st.label)}</span></div>`
      ).join("");
      const screen = s.video
        ? `<video src="${s.video}" autoplay loop muted playsinline></video>`
        : s.img
        ? `<img src="${s.img}" alt="">`
        : `<span class="ph-tag">FILL IN</span>`;
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="pc">
          <div class="pc__left">
            <div class="pc__head">
              ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
              <h2 class="intro-h pc__title">${s.h}</h2>
            </div>
            <div class="pc__info">
              ${s.kicker ? `<p class="pc__kicker">${esc(s.kicker)}</p>` : ""}
              ${s.body ? `<p class="pc__body">${s.body}</p>` : ""}
              ${stats ? `<div class="pc__stats">${stats}</div>` : ""}
            </div>
          </div>
          <div class="pc__media"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>
            <div class="pc__win">
              <div class="pc__bar">
                <span class="pc__dots"><span class="pf-dot pf-dot--r"></span><span class="pf-dot pf-dot--y"></span><span class="pf-dot pf-dot--g"></span></span>
                <span class="pc__addr"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 10V8a6 6 0 1 1 12 0v2" stroke="#9AA0A6" stroke-width="2" stroke-linecap="round"/><rect x="4" y="10" width="16" height="10" rx="2.5" fill="#9AA0A6"/></svg>block-builder.wayfair.com</span>
              </div>
              <div class="pc__screen">${screen}</div>
            </div>
          </div>
        </div>`;
    }

    case "duosplit": {
      const ps = s.panels || [];
      const n = ps.length;
      const panels = ps.map(p =>
        `<div class="duo__panel duo__panel--${p.tone || "light"}">
          <div class="duo__inner">
            ${p.emoji ? `<span class="duo__emoji">${esc(p.emoji)}</span>` : ""}
            ${p.eyebrow ? `<p class="duo__eyebrow">${esc(p.eyebrow)}</p>` : ""}
            <h2 class="duo__title">${esc(p.h)}</h2>
            ${p.body ? `<p class="duo__body">${esc(p.body)}</p>` : ""}
          </div>
        </div>`).join("");
      const ops = ps.map((p, i) => p.op
        ? `<span class="duo__op" style="left:${(i / n * 100).toFixed(4)}%">${esc(p.op)}</span>`
        : "").join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="duo duo--${n}">${panels}${ops}${s.eyebrow ? `<p class="duo__kicker">${esc(s.eyebrow)}</p>` : ""}</div>`;
    }

    case "probsplit": {
      const L = s.left || {};
      const R = s.right || {};
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="intro-h">${esc(s.h)}</h2>
        <div class="ps2">
          <div class="ps2__col ps2__col--stat">
            <p class="ps2__num"><span class="ps2__idx">${esc(L.idx || "")}</span>${esc(L.label || "")}</p>
            <div class="ps2__big">${esc(L.stat || "")}</div>
            <p class="ps2__cap">${esc(L.cap || "")}</p>
          </div>
          <div class="ps2__col ps2__col--prob">
            <p class="ps2__num"><span class="ps2__idx">${esc(R.idx || "")}</span>${esc(R.label || "")}</p>
            <h3 class="ps2__h">${esc(R.h || "")}</h3>
            ${R.body ? `<p class="ps2__body">${esc(R.body)}</p>` : ""}
            ${R.img ? `<div class="ps2__media"><img src="${R.img}" alt=""></div>` : ""}
          </div>
        </div>`;
    }

    case "quotesplit": {
      const q = s.quote || {};
      const r = s.right || {};
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="qs">
          <div class="qs__panel qs__panel--dark">
            <div class="qs__inner">
              ${q.eyebrow ? `<p class="qs__eyebrow">${esc(q.eyebrow)}</p>` : ""}
              <span class="qs__mark" aria-hidden="true">&ldquo;</span>
              <blockquote class="qs__quote">${esc(q.text).replace(/\n/g, "<br>")}</blockquote>
              ${q.cite ? `<p class="qs__cite">${esc(q.cite)}</p>` : ""}
              ${q.note ? `<p class="qs__note">${esc(q.note)}</p>` : ""}
            </div>
          </div>
          <div class="qs__panel qs__panel--light">
            <div class="qs__inner">
              ${r.eyebrow ? `<p class="qs__r-eyebrow">${esc(r.eyebrow)}</p>` : ""}
              <h2 class="qs__title">${esc(r.h)}</h2>
              ${r.body ? `<p class="qs__body">${esc(r.body)}</p>` : ""}
            </div>
          </div>
        </div>`;
    }

    case "phasesplit": {
      const media = (p, dark) => {
        if (p.crop) {
          const winW = p.zoom || (p.img ? "190%" : "100%");
          const screenInner = p.img
            ? `<img src="${p.img}" alt="">`
            : `<span class="phs__phtag">${esc(p.tag || "Placeholder image")}</span>`;
          const winMod = !p.img ? " phs__win--fill" : (p.fitH ? " phs__win--fit" : "");
          return `<div class="phs__media phs__media--crop">
            <div class="phs__win${winMod}" style="width:${winW}">
              <div class="phs__winbar"><span class="pf-dot pf-dot--r"></span><span class="pf-dot pf-dot--y"></span><span class="pf-dot pf-dot--g"></span></div>
              <div class="phs__screen${p.img ? "" : " phs__screen--ph"}"${p.bg ? ` style="background:${p.bg}"` : ""}>${screenInner}</div>
            </div>
          </div>`;
        }
        if (p.img) {
          return `<div class="phs__media"${p.bg ? ` style="background:${p.bg}"` : ""}><img src="${p.img}" alt=""></div>`;
        }
        return `<div class="phs__media phs__media--ph${dark ? " phs__media--ph-dark" : ""}"><span class="phs__phtag">${esc(p.tag || "Placeholder image")}</span></div>`;
      };
      const block = (p, dark) => `<div class="phs__block">
          ${p.eyebrow ? `<p class="phs__eyebrow">${esc(p.eyebrow)}</p>` : ""}
          <p class="phs__label">${esc(p.h)}</p>
          ${media(p, dark)}
        </div>`;
      const L = s.left || {}, R = s.right || {};
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="phs">
          <div class="phs__panel phs__panel--light">
            <div class="phs__titlezone"><h2 class="phs__title">${esc(s.h)}</h2></div>
            ${block(L, false)}
          </div>
          <div class="phs__panel phs__panel--dark">
            <div class="phs__titlezone"></div>
            ${block(R, true)}
          </div>
        </div>`;
    }

    case "mediasplit": {
      const m = s.media || {};
      const cropStyle = m.cropTL ? ` style="width:${m.zoom || "130%"};height:${m.zoom || "130%"}"` : "";
      const inner = m.video
        ? (m.click
          ? `<div class="sc-vid js-video-toggle" title="Click to play"><video src="${m.video}" muted loop playsinline preload="metadata"${m.speed ? ` data-speed="${m.speed}"` : ""}${cropStyle}></video><span class="pf-vid__play" aria-hidden="true"></span></div>`
          : `<video src="${m.video}" autoplay loop muted playsinline${m.speed ? ` data-speed="${m.speed}"` : ""}${cropStyle}></video>`)
        : m.imgs
        ? m.imgs.map(src => `<img src="${src}" alt="">`).join("")
        : m.img
        ? `<img src="${m.img}" alt=""${cropStyle}>`
        : `<span class="ph-tag">${esc(m.tag || "FILL IN")}</span><span class="ph-box__txt">${esc(m.txt || "")}</span>`;
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="ms${s.reverse ? " ms--reverse" : ""}${s.bleed ? " ms--bleed" : ""}${s.refImg ? " ms--refimg" : ""}${s.refPanel ? " ms--refpanel" : ""}">
          <div class="ms__media${m.contain ? " ms__media--contain" : ""}${m.cropTL ? " ms__media--croptl" : ""}"${(m.bg || m.pad) ? ` style="${m.bg ? `background:${m.bg};` : ""}${m.pad ? `padding:${m.pad};` : ""}"` : ""}>${inner}${m.note ? `<p class="ms__note">${esc(m.note)}</p>` : ""}</div>
          <div class="ms__text">
            ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="intro-h">${s.h}</h2>
            ${s.body ? `<p class="ms__body">${s.body}</p>` : ""}
            ${s.points ? `<ul class="ms__list">${s.points.map(pt => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
          </div>
        </div>`;
    }

    case "flowchart": {
      const W = 940, H = 440, bH = 54;
      const box = (b) => `<div class="fc__box${b._in ? " fc__box--in" : ""}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${bH}px">
          <div class="fc__bt"><span class="fc__emoji">${b.emoji || ""}</span>${esc(b.title)}</div>
          ${b.sub ? `<div class="fc__bs">${esc(b.sub)}</div>` : ""}
        </div>`;
      const spanX = 90, spanW = 760, cx = spanX + spanW / 2;
      const inp = s.inputs || [];
      const n = inp.length, gap = 20;
      const iw = n > 0 ? (spanW - gap * (n - 1)) / n : spanW;
      const inputs = inp.map((b, i) => ({ ...b, x: spanX + i * (iw + gap), y: 0, w: iw, _in: true }));
      const centers = inputs.map(b => b.x + b.w / 2);
      const steps = (s.steps || []).map((b, i) => ({ ...b, x: spanX, y: 90 + i * 72, w: spanW }));
      const boxes = [...inputs, ...steps].map(box).join("");
      const lastY = 90 + (steps.length - 1) * 72 + bH / 2;
      const wires = `<svg class="fc__wires" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        <defs><marker id="fcah" markerWidth="9" markerHeight="9" refX="5.5" refY="4" orient="auto"><path d="M1,1 L6,4 L1,7" fill="none" stroke="var(--fc-wire)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
        <g fill="none" stroke="var(--fc-wire)" stroke-width="1.4">
          ${centers.map(c => `<path d="M${c},54 V72"/>`).join("")}
          ${centers.length > 1 ? `<path d="M${centers[0]},72 H${centers[centers.length - 1]}"/>` : ""}
          <path d="M${cx},72 V88" marker-end="url(#fcah)"/>
          ${steps.slice(1).map((b, i) => { const y0 = 90 + i * 72 + bH; return `<path d="M${cx},${y0} V${y0 + 16}" marker-end="url(#fcah)"/>`; }).join("")}
          ${s.loop ? `<path d="M850,${lastY} H890 V117 H852" marker-end="url(#fcah)"/>` : ""}
        </g>
      </svg>`;
      return `${s.eyebrow ? `<p class="fc__eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${s.h ? `<h2 class="fc__title">${esc(s.h)}</h2>` : ""}
        <div class="fc" style="width:${W}px;height:${H}px">${wires}${boxes}</div>`;
    }

    case "mediafeatures": {
      const m = s.media || {};
      const media = m.video
        ? `<div class="sc-vid js-video-toggle" title="Click to play"><video src="${m.video}" muted loop playsinline preload="metadata"${m.speed ? ` data-speed="${m.speed}"` : ""}></video><span class="pf-vid__play" aria-hidden="true"></span></div>`
        : m.img
        ? `<img src="${m.img}" alt="">`
        : `<div class="mf__placeholder"><span class="mf__play" aria-hidden="true">▶</span><span class="mf__phtxt">${esc(m.txt || "Video")}</span></div>`;
      const items = (s.items || []).map(it => `
        <div class="mf__item">
          ${it.label ? `<h3 class="mf__label">${esc(it.label)}</h3>` : ""}
          ${it.body ? `<p class="mf__body">${esc(it.body)}</p>` : ""}
        </div>`).join("");
      return `<div class="mf">
          <div class="mf__media">${media}</div>
          <div class="mf__text">
            ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="mf__title">${esc(s.h)}</h2>` : ""}
            <div class="mf__items">${items}</div>
          </div>
        </div>`;
    }

    case "framepair": {
      const lock = `<svg class="bp__lock" width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" fill="#9AA0A6"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#9AA0A6" stroke-width="2" fill="none"/></svg>`;
      const back = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const fwd = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const reload = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 1 0-.9 4.5M20 5v6h-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const caret = `<svg class="bp__caret" width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const arrow = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const frame = (fr) => `
        <div class="bp__win">
          <div class="bp__bar">
            <span class="bp__dots"><span class="pf-dot pf-dot--r"></span><span class="pf-dot pf-dot--y"></span><span class="pf-dot pf-dot--g"></span></span>
            <span class="bp__addr">${lock}<span class="bp__url">${fr.url ? esc(fr.url) : ""}</span>${caret}</span>
          </div>
          <div class="bp__screen"${fr.bg ? ` style="background:${fr.bg}"` : ""}><img src="${fr.img}" alt=""></div>
        </div>`;
      const frames = s.frames || [];
      const single = frames.length === 1;
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        ${s.sub ? `<p class="bp__sub">${esc(s.sub)}</p>` : ""}
        <div class="bp${single ? " bp--single" : ""}">
          ${single && s.bare
            ? `<div class="bp__bare"${frames[0] && frames[0].bg ? ` style="background:${frames[0].bg}"` : ""}><img src="${(frames[0] || {}).img}" alt=""></div>`
            : frame(frames[0] || {})}
          ${single ? "" : `<div class="bp__arrow">${arrow}</div>${frame(frames[1] || {})}`}
        </div>`;
    }

    case "statssplit": {
      const cards = (s.stats || []).map(st =>
        `<div class="stat-card stat-card--toplabel"${st.bg ? ` style="background:${st.bg}"` : ""}>
          <p class="stat-card__label">${esc(st.label)}</p>
          <div class="stat-card__num">${esc(st.num)}</div>
          <p class="stat-card__sub">${st.sub ? esc(st.sub) : "&nbsp;"}</p>
        </div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="bento">
          <div class="bento__left">
            ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="intro-h">${s.h}</h2>
            ${s.body ? `<p class="bento__body">${s.body}</p>` : ""}
          </div>
          <div class="stat-grid stat-grid--split">${cards}</div>
        </div>`;
    }

    case "bentosplit": {
      const stack = (s.cards || []).length <= 2;
      const cards = (s.cards || []).map((c, i) => {
        const inner = c.video
          ? `<video src="${c.video}" autoplay loop muted playsinline></video>`
          : c.img
          ? `<img src="${c.img}" alt=""${c.top ? ` style="object-position:top"` : ""}>`
          : `<span class="ph-tag">${esc(c.tag || "FILL IN")}</span><span class="ph-box__txt">${esc(c.txt || "")}</span>`;
        return `<div class="bento__card${!stack && i === 0 ? " bento__card--tall" : ""}">${inner}</div>`;
      }).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="bento">
          <div class="bento__left">
            ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="intro-h">${s.h}</h2>
            ${s.body ? `<p class="bento__body">${s.body}</p>` : ""}
            ${s.chipsImg ? `<img class="bento__chips${s.chipsWide ? " bento__chips--wide" : ""}" src="${s.chipsImg}" alt="">` : ""}
            ${s.flow ? `<div class="bento__flow">${s.flow.map(f => `<div class="bento__flowitem"><p class="bento__flowlabel">${f.icon ? `<img class="bento__flowicon" src="${f.icon}" alt="">` : `<span class="bento__flowemoji" aria-hidden="true">${f.emoji}</span>`}${esc(f.label)}</p><p class="bento__flowtext">${esc(f.text)}</p></div>`).join("")}</div>` : ""}
          </div>
          <div class="bento__grid${stack ? " bento__grid--stack" : ""}">${cards}</div>
        </div>`;
    }

    case "impactsplit": {
      const arrow = `<svg class="imp__arrow" width="0.62em" height="0.62em" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21V4M5 11l7-7 7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const metrics = (s.metrics || []).map(m =>
        `<div class="imp__stat">
          ${m.top ? `<span class="imp__top">${esc(m.top)}</span>` : ""}
          <span class="imp__num${m.green ? " imp__num--green" : ""}${m.red ? " imp__num--red" : ""}">${esc(m.num)}${m.up ? arrow : ""}</span>
          <span class="imp__lbl">${esc(m.label)}</span>
          ${m.sub ? `<span class="imp__sub">${esc(m.sub)}</span>` : ""}
        </div>`
      ).join("");
      const m = s.media || {};
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="imp${s.bleed ? " imp--bleed" : ""}">
          <div class="imp__media${m.cap ? " imp__media--cap" : ""}${m.frame ? " imp__media--frame" : ""}${m.crop ? " imp__media--crop imp__media--crop-" + m.crop : ""}"${m.bg ? ` style="background:${m.bg}"` : ""}>${m.img ? (m.frame ? `<div class="pc__win"><div class="pc__bar"><span class="pc__dots"><span class="pf-dot pf-dot--r"></span><span class="pf-dot pf-dot--y"></span><span class="pf-dot pf-dot--g"></span></span><span class="pc__addr"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 10V8a6 6 0 1 1 12 0v2" stroke="#9AA0A6" stroke-width="2" stroke-linecap="round"/><rect x="4" y="10" width="16" height="10" rx="2.5" fill="#9AA0A6"/></svg>${esc(m.addr || "wayfair.com")}</span></div><div class="pc__screen"><img src="${m.img}" alt=""></div></div>` : `<img src="${m.img}" alt="">`) : `<span class="ph-tag">FILL IN</span>`}${m.cap ? `<p class="imp__cap">${esc(m.cap)}</p>` : ""}</div>
          <div class="imp__right">
            ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="imp__title">${s.h}</h2>` : ""}
            <div class="imp__stats${s.statsBottom ? " imp__stats--bottom" : ""}">${metrics}</div>
            ${s.body ? `<p class="imp__body">${s.body}</p>` : ""}
          </div>
        </div>`;
    }

    case "chapters": {
      const items = (s.items || []).map(it => `<div class="chap__item">
        <p class="chap__name">${esc(it.name)}</p>
        ${it.desc ? `<p class="chap__desc">${esc(it.desc)}</p>` : ""}
      </div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="chap">
          <div class="chap__left"><h2 class="intro-h">${s.h}</h2></div>
          <div class="chap__list">${items}</div>
        </div>`;
    }

    case "principles": {
      const items = (s.items || []).map(it => `<div class="prin-item">
        <div class="prin-icon${it.icon ? " prin-icon--img" : ""}">${it.icon ? `<img src="${it.icon}" alt="">` : `<span class="ph-tag">ICON</span>`}</div>
        <p class="prin-name">${esc(it.name)}</p>
        <p class="prin-desc">${esc(it.desc)}</p>
      </div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        <div class="prin-grid${s.cols ? ` prin-grid--${s.cols}` : ""}">${items}</div>`;
    }

    case "timeline": {
      const entries = (s.items || []).map(it => `<div class="tl-entry tl-entry--${it.side || "right"}">
        <span class="tl-dot"></span>
        <div class="tl-content">
          ${it.logo ? `<img class="tl-logo" src="${it.logo}" alt="">` : ""}
          ${it.org ? `<p class="tl-org">${esc(it.org)}</p>` : ""}
          ${it.sub ? `<p class="tl-sub">${esc(it.sub)}</p>` : ""}
          ${it.desc ? `<p class="tl-desc">${esc(it.desc)}</p>` : ""}
          ${it.img ? `<div class="tl-img"><img src="${it.img}" alt=""></div>`
            : it.imgPh ? `<div class="tl-img tl-img--ph"><span class="ph-tag">FILL IN</span><span class="ph-box__txt">${esc(it.imgPh)}</span></div>` : ""}
        </div>
      </div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="tl-layout">
          <div class="tl-titlecol"><h2 class="intro-h">${s.h}</h2></div>
          <div class="tline"><div class="tl-line" aria-hidden="true"></div>${entries}</div>
        </div>`;
    }

    case "bullets":
      return `<h2 class="s-h2">${esc(s.h)}</h2>
        <ul class="big-list">${s.items.map(li => `<li>${esc(li)}</li>`).join("")}</ul>`;

    case "agenda":
      return `<div class="agenda">
          <h2 class="agenda__title">${esc(s.h || "Agenda")}</h2>
          <ol class="agenda__list">
            ${(s.items || []).map((it, i) => `<li class="agenda__row">
              <span class="agenda__num">${String(i + 1).padStart(2, "0")}</span>
              <span class="agenda__label">${esc(it)}</span>
            </li>`).join("")}
          </ol>
        </div>`;

    case "jobflow": {
      const rows = s.rows || [];
      const JF_COLORS = {
        purple: { bg: "#F0EBFB", ac: "#8B5CF6" },
        pink: { bg: "#FCEBF1", ac: "#E7588A" },
        amber: { bg: "#FBF3DA", ac: "#D69B33" },
        blue: { bg: "#E9F0FC", ac: "#5B8DEF" },
        green: { bg: "#E8F6EC", ac: "#46B96B" },
        violet: { bg: "#F1ECFB", ac: "#9B7BE0" },
        gray: { bg: "#F1F1EF", ac: "#98988F" }
      };
      const JF_ICONS = {
        chart: '<path d="M5 20V11M12 20V4M19 20v-6"/>',
        doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
        target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
        code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
        image: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20 16l-5-5-7 7"/>',
        trend: '<path d="M3 17l6-6 4 4 7-7"/><path d="M17 8h4v4"/>',
        /* Lucide FlaskConical */
        flask: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
        /* Lucide Clock */
        clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        /* Lucide Blocks */
        blocks: '<path d="M10 22V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H10"/><rect x="14" y="2" width="8" height="8" rx="1"/>',
        /* Lucide LocateFixed */
        locate: '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>',
        /* Lucide FileBox */
        filebox: '<path d="M14.5 22H18a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><polyline points="14 2 14 8 20 8"/><path d="M2.97 13.12c-.6.36-.97 1.02-.97 1.74v3.28c0 .72.37 1.38.97 1.74l3 1.83c.63.39 1.43.39 2.06 0l3-1.83c.6-.36.97-1.02.97-1.74v-3.28c0-.72-.37-1.38-.97-1.74l-3-1.83a1.97 1.97 0 0 0-2.06 0z"/><path d="M7 17v5"/><path d="M4.5 15.5 7 17l2.5-1.5"/>',
        /* Lucide Globe */
        globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'
      };
      const di = s.hDim ? s.h.indexOf(s.hDim) : -1;
      const titleHtml = di >= 0
        ? `${esc(s.h.slice(0, di)).replace(/\s+$/, "")}<br><span class="jf-dim">${esc(s.h.slice(di))}</span>`
        : esc(s.h);
      const n = rows.length;
      const busX = 58, y0 = (0.5 / n) * 100, yN = ((n - 0.5) / n) * 100;
      const conns = rows.map((r, i) => {
        const y = ((i + 0.5) / n) * 100;
        return `<path class="jf__cline" d="M0,${y.toFixed(2)} H${busX}"/>`;
      }).join("")
        + `<path class="jf__cline" d="M${busX},${y0.toFixed(2)} V${yN.toFixed(2)}"/>`
        + `<path class="jf__cline" d="M${busX},50 H100"/>`;
      const iconSvg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${JF_ICONS[k] || ""}</svg>`;
      return `${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="s-h2 s-h2--sm s-h2--full jf-title">${esc(s.h)}</h2>
        <div class="jf">
          <div class="jf__col jf__roles">
            <p class="jf__hd">JOB ROLES</p>
            <ul class="jf__list">
              ${rows.map(r => `<li class="jf__chip"><span class="chip-emoji" aria-hidden="true">${CHIP_EMOJI[r.role] || "•"}</span><span>${esc(r.role)}</span></li>`).join("")}
            </ul>
          </div>
          <div class="jf__col jf__jobs">
            <p class="jf__hd">DIFFERENT JOBS</p>
            <ul class="jf__list">
              ${rows.map(r => { const c = JF_COLORS[r.c] || JF_COLORS.gray; return `<li class="jf__job"><span class="jf__jobtxt" style="background:${c.bg};border:1px solid ${c.ac}55"><span class="jf__icon" style="color:${c.ac}">${iconSvg(r.icon)}</span><span>${esc(r.job)}</span></span></li>`; }).join("")}
            </ul>
          </div>
          <div class="jf__col jf__conn">
            <p class="jf__hd" aria-hidden="true">&nbsp;</p>
            <div class="jf__connwrap"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${conns}</svg><span class="jf__arrow" aria-hidden="true"></span></div>
          </div>
          <div class="jf__col jf__platform">
            <p class="jf__hd">ONE SHARED PLATFORM</p>
            <div class="jf__platwrap">
              <div class="jf__panel"><img src="${s.img}" alt=""></div>
            </div>
          </div>
        </div>`;
    }

    case "divider":
      return `<div class="divider${s.center ? " divider--center" : ""}"><span class="divider__label${s.sm ? " divider__label--sm" : ""}">${esc(s.h)}</span>${s.sub ? `<span class="divider__sub">${esc(s.sub)}</span>` : ""}</div>`;

    case "thankyou":
      return `<div class="ty">
          <h2 class="ty__h">${esc(s.h || "Thank you")}</h2>
          ${s.sub ? `<p class="ty__sub">${esc(s.sub)}</p>` : ""}
          ${s.contact ? `<p class="ty__contact">${esc(s.contact)}</p>` : ""}
        </div>`;

    case "challenge":
      return `<div class="ch-center">
          ${s.eyebrow ? `<p class="ch-eyebrow">${esc(s.eyebrow)}</p>` : ""}
          ${s.tag ? `<span class="ch-chip${s.chipTone === "fuchsia" ? " ch-chip--fuchsia" : ""}">${esc(s.tag)}</span>` : ""}
          <h2 class="ch-title">${s.h}</h2>
          ${s.sub ? `<p class="ch-sub">${esc(s.sub)}</p>` : ""}
          ${s.cols ? `<div class="ch-cols">${s.cols.map(c => `<div class="ch-col">${c.label ? `<p class="ch-col__label">${esc(c.label)}</p>` : ""}<h3 class="ch-col__h">${esc(c.h)}</h3>${c.body ? `<p class="ch-col__body">${esc(c.body)}</p>` : ""}</div>`).join("")}</div>` : ""}
        </div>${s.steps ? `<div class="ch-steps">${s.steps.map((t, i) => `<span class="ch-step"><span class="ch-step__n">${i + 1}</span>${esc(t)}</span>`).join("")}</div>` : ""}`;

    case "overview":
      return `<div class="ovw">
          <div class="ovw__head">
            <h2 class="ovw__title">${s.h}</h2>
            ${s.tag ? `<span class="ch-chip ovw__chip">${esc(s.tag)}</span>` : ""}
          </div>
          <div class="ovw__rows">
            ${(s.steps || []).map((t, i) => `<div class="ovw__row"><span class="ovw__num">${String(i + 1).padStart(2, "0")}</span><span class="ovw__text">${esc(t)}</span></div>`).join("")}
          </div>
        </div>`;

    case "quotewall": {
      const m = s.media || {};
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="qw">
          <div class="qw__left">
            ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="qw__title">${s.h}</h2>
            <div class="qw__quotes">
              ${(s.quotes || []).map(q => `<blockquote class="qw__q">${q.text ? esc(q.text) : `<span class="qw__ph">Quote</span>`}${q.who ? `<cite class="qw__cite">${esc(q.who)}</cite>` : ""}</blockquote>`).join("")}
            </div>
          </div>
          <div class="qw__right"${m.bg ? ` style="background:${m.bg}"` : ""}>
            ${m.img ? `<img src="${m.img}" alt="">` : `<span class="ph-tag">FILL IN</span>`}
          </div>
        </div>`;
    }

    case "fullimage":
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="fullimg"${s.bg ? ` style="background:${s.bg}"` : ""}>${s.img ? `<img src="${s.img}" alt="">` : `<span class="ph-tag">FILL IN</span>`}</div>`;

    case "rolesplit": {
      const cols = (s.cols || []).map(c => `
        <div class="rs__col">
          ${c.emoji ? `<span class="rs__emoji">${esc(c.emoji)}</span>` : ""}
          ${c.label ? `<p class="rs__label">${esc(c.label)}</p>` : ""}
          ${c.h ? `<h3 class="rs__h">${esc(c.h)}</h3>` : ""}
          ${c.body ? `<p class="rs__body">${esc(c.body)}</p>` : ""}
        </div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="rs">
          <div class="rs__head">
            ${s.eyebrow ? `<p class="s-eyebrow rs__eyebrow${s.eyebrowTone === "fuchsia" ? " rs__eyebrow--fuchsia" : ""}">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="intro-h rs__title">${s.h}</h2>` : ""}
          </div>
          <hr class="rs__rule">
          <div class="rs__cols">${cols}</div>
        </div>`;
    }

    case "impactnext": {
      const cards = (s.cards || []).map(c => `
        <div class="inx__card">
          ${c.emoji ? `<span class="inx__emoji" aria-hidden="true">${esc(c.emoji)}</span>` : ""}
          <h3 class="inx__ch">${esc(c.h)}</h3>
          <p class="inx__cb">${esc(c.body)}</p>
        </div>`).join("");
      return `<div class="inx">
          <div class="inx__head">
            ${s.eyebrow ? `<p class="s-eyebrow inx__eyebrow">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="intro-h inx__title">${s.h}</h2>` : ""}
          </div>
          <div class="inx__cards">${cards}</div>
          ${s.next ? `<div class="inx__next">
            <span class="inx__arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <div class="inx__ntext">
              ${s.next.label ? `<p class="inx__nlabel">${esc(s.next.label)}</p>` : ""}
              ${s.next.body ? `<p class="inx__nbody">${esc(s.next.body)}</p>` : ""}
            </div>
          </div>` : ""}
        </div>`;
    }

    case "nextduo": {
      const cards = (s.cards || []).map(c => `
        <div class="ndu__item">
          <div class="ndu__media" style="background:${c.bg}">
            ${c.img ? `<img class="ndu__img" src="${IMG + c.img}" alt="">` : `<span class="ndu__ph">${esc(c.phTxt || "Placeholder")}</span>`}
          </div>
          ${c.label ? `<p class="ndu__label">${esc(c.label)}</p>` : ""}
          ${c.caption ? `<p class="ndu__caption">${esc(c.caption)}</p>` : ""}
        </div>`).join("");
      return `<div class="ndu">
          <div class="ndu__head">
            ${s.eyebrow ? `<p class="s-eyebrow ndu__eyebrow">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="ndu__title">${esc(s.h)}</h2>` : ""}
          </div>
          <div class="ndu__grid">${cards}</div>
        </div>`;
    }

    case "pitch": {
      const cards = (s.pillars || []).map(p => `
        <div class="pit__card">
          <span class="pit__icon" aria-hidden="true">${esc(p.emoji)}</span>
          <h3 class="pit__h">${esc(p.h)}</h3>
          <p class="pit__b">${esc(p.body)}</p>
          ${p.proof ? `<p class="pit__proof">${esc(p.proof)}</p>` : ""}
        </div>`).join("");
      return `<div class="pit">
          <div class="pit__head">
            ${s.eyebrow ? `<p class="s-eyebrow pit__eyebrow">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="pit__title">${s.h}</h2>` : ""}
            ${s.sub ? `<p class="pit__sub">${esc(s.sub)}</p>` : ""}
          </div>
          <div class="pit__grid">${cards}</div>
        </div>`;
    }

    case "optioncards": {
      const cols = (s.cols || []).map((c, i) => `
        <div class="oc__card">
          <div class="oc__iconwrap">
            <span class="oc__badge">${i + 1}</span>
            <div class="oc__tile">${optionLogo(c.icon)}</div>
          </div>
          ${c.h ? `<h3 class="oc__h">${esc(c.h)}</h3>` : ""}
          ${c.reason ? `<p class="oc__reason"><span class="oc__x" aria-hidden="true">✕</span><span>${esc(c.reason)}</span></p>` : ""}
        </div>`).join("");
      return `${s.eyebrow ? `<p class="oc__eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${s.h ? `<h2 class="oc__title">${esc(s.h)}</h2>` : ""}
        <div class="oc__grid">${cols}</div>`;
    }

    case "optionpick": {
      const small = (s.cols || []).map((c, i) => `
        <div class="oc__card oc__card--sm is-dimmed">
          <div class="oc__iconwrap oc__iconwrap--sm">
            <span class="oc__badge">${i + 1}</span>
            <div class="oc__tile">${optionLogo(c.icon)}</div>
          </div>
          ${c.h ? `<h3 class="oc__h oc__h--sm">${esc(c.h)}</h3>` : ""}
          ${c.reason ? `<p class="oc__reason oc__reason--sm"><span class="oc__x" aria-hidden="true">✕</span><span>${esc(c.reason)}</span></p>` : ""}
        </div>`).join("");
      const p = s.pick || {};
      return `${s.eyebrow ? `<p class="oc__eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${s.h ? `<h2 class="oc__title">${esc(s.h)}</h2>` : ""}
        <div class="op__layout">
          <div class="op__rejected">${small}</div>
          <div class="op__pick">
            <span class="op__badge">${s.pickBadge || "4"}</span>
            ${p.img ? `<div class="op__shot"><img src="${IMG + p.img}" alt=""></div>` : ""}
            <div class="op__pickbody">
              ${p.h ? `<h3 class="op__h">${esc(p.h)}</h3>` : ""}
              ${p.reason ? `<p class="op__reason"><span class="op__check" aria-hidden="true">✓</span><span>${esc(p.reason)}</span></p>` : ""}
            </div>
          </div>
        </div>`;
    }

    case "branchtree": {
      const cols = (s.cols || []).map(c => `
        <div class="bt__col">
          ${c.emoji ? `<span class="bt__emoji">${esc(c.emoji)}</span>` : ""}
          ${c.h ? `<h3 class="bt__h">${esc(c.h)}</h3>` : ""}
          ${c.body ? `<p class="bt__body">${esc(c.body)}</p>` : ""}
        </div>`).join("");
      return `${s.eyebrow ? `<p class="bt__eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${s.h ? `<h2 class="bt__title">${esc(s.h)}</h2>` : ""}
        <div class="bt__tree">
          ${s.node ? `<span class="bt__node">${esc(s.node)}</span>` : ""}
          <svg class="bt__wires" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
            <path d="M500 0 V28 M220 28 H780 M220 28 V64 M780 28 V64" fill="none" stroke="var(--surface-2)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
          </svg>
          <div class="bt__cols">${cols}</div>
        </div>`;
    }

    case "scopemap": {
      const GRAY = "#C2C2CC", ME = "#6366F1";
      const PW = 40, PH = 40;
      const person = (cx, cy, fill, sc) => {
        sc = sc || 1;
        const r = 11 * sc, bw = 15 * sc, bh = 14 * sc, br = 8 * sc, gap = 4 * sc, by = cy + r + gap;
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
          + `<path d="M${cx - bw} ${by + bh} L${cx - bw} ${by + br} Q${cx - bw} ${by} ${cx - bw + br} ${by} L${cx + bw - br} ${by} Q${cx + bw} ${by} ${cx + bw} ${by + br} L${cx + bw} ${by + bh} Z" fill="${fill}"/>`;
      };
      const blob = (mx, ty, rows, fill) => rows.map((n, ri) => {
        const sx = mx - ((n - 1) * PW) / 2, cy = ty + ri * PH;
        let o = ""; for (let c = 0; c < n; c++) o += person(sx + c * PW, cy, fill); return o;
      }).join("");
      const tl = (x, y, t, c) => `<text x="${x}" y="${y}" text-anchor="middle" class="${c}">${t}</text>`;
      const svg = `<svg class="scope-svg" viewBox="0 0 1120 510" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="560" cy="58" r="46" fill="#EEF0FE"/>
        ${person(560, 46, ME, 1.55)}
        ${tl(560, 120, "Me · Product Designer", "sc-me")}
        ${blob(230, 160, [1, 2], GRAY)}${tl(230, 292, "Product &amp; leadership", "sc-ttl")}${tl(230, 313, "1 PM · Director · Assoc. Director", "sc-cap")}
        ${blob(560, 160, [2, 4, 2], GRAY)}${tl(560, 292, "Engineering", "sc-ttl")}${tl(560, 313, "8 engineers", "sc-cap")}
        ${blob(890, 160, [1, 3], GRAY)}${tl(890, 292, "★ Google", "sc-ttl")}${tl(890, 313, "Key AI partner", "sc-cap")}
        ${blob(230, 365, [1, 2], GRAY)}${tl(230, 472, "Machine Learning", "sc-ttl")}
        ${blob(560, 365, [1, 2], GRAY)}${tl(560, 472, "Data Science", "sc-ttl")}
        ${blob(890, 365, [1, 3], GRAY)}${tl(890, 472, "Design alignment", "sc-ttl")}${tl(890, 493, "Homepage · PDP · Browse · Search", "sc-cap")}
      </svg>`;
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="scope">
          <div class="scope__head">
            ${s.eyebrow ? `<p class="s-eyebrow rs__eyebrow">${esc(s.eyebrow)}</p>` : ""}
            ${s.h ? `<h2 class="intro-h scope__title">${s.h}</h2>` : ""}
          </div>
          <div class="scope__diagram">${svg}</div>
        </div>`;
    }

    case "blank":
      return "";

    case "intro": {
      const stat = s.stat
        ? `<div class="intro-stat${s.stat.confirm ? " intro-stat--confirm" : ""}">${s.stat.confirm ? `<span class="ph-tag ph-tag--confirm">CONFIRM</span>` : ""}<span class="intro-stat__n">${esc(s.stat.num)}</span>${s.stat.unit ? `<span class="intro-stat__u">${esc(s.stat.unit)}</span>` : ""}</div>`
        : "";
      const fills = (s.fills || []).map(f =>
        `<div class="ph-box"><span class="ph-tag${/confirm/i.test(f.tag) ? " ph-tag--confirm" : ""}">${esc(f.tag)}</span><span class="ph-box__txt">${esc(f.txt)}</span></div>`
      ).join("");
      const ev = (stat || fills) ? `<div class="intro-ev">${stat}${fills}</div>` : "";
      const support = (s.support && s.support.length)
        ? `<ul class="intro-support">${s.support.map(l => `<li>${esc(l)}</li>`).join("")}</ul>`
        : "";
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="intro-h${s.title ? " intro-h--title" : ""}">${s.h}</h2>
        ${s.sub ? `<p class="showcase-sub">${s.sub}</p>` : ""}
        ${support}
        ${ev}`;
    }

    case "titlehero": {
      const art = s.art || {};
      const icon = `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="12" width="32" height="24" rx="4"/><circle cx="18" cy="21" r="3"/><path d="M12 34 L22 25 L28 30 L36 23 L40 27"/></svg>`;
      const slot = (cls) => art[cls]
        ? `<img class="th-art th-art--${cls}" src="${art[cls]}" alt="">`
        : "";
      // Figma-brand accent: most letters black, 5 picked letters each take one Figma color
      const figMap = { 0: "#F24E1E", 3: "#A259FF", 6: "#1ABCFE", 9: "#0ACF83", 11: "#FF7262" };
      let li = 0;
      const coloredName = [...String(s.name || "")]
        .map(ch => {
          if (ch === " ") return " ";
          const col = figMap[li++];
          return col ? `<span style="color:${col}">${esc(ch)}</span>` : esc(ch);
        })
        .join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="th">
          ${s.greet ? `<span class="th__greet">${esc(s.greet)}</span>` : ""}
          ${slot("tl")}
          ${slot("r")}
          ${slot("bl")}
          ${slot("br")}
          <div class="th__center">
            <div class="th__namewrap">
              <h1 class="th__name">${coloredName}</h1>
              <span class="th__cursor" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><path d="M5.5 3.2 L5.5 20.8 L10 16.4 L12.7 22 L15.3 20.8 L12.6 15.3 L18.7 15.3 Z" fill="#1ABCFE" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>
              </span>
            </div>
            ${s.sub ? `<p class="th__sub">${esc(s.sub)}</p>` : ""}
          </div>
        </div>`;
    }

    case "problemflow": {
      const bar = `<div class="pf-win__bar"><span class="pf-dot pf-dot--r"></span><span class="pf-dot pf-dot--y"></span><span class="pf-dot pf-dot--g"></span></div>`;
      const win = (inner, bodyCls) => `<div class="pf-win">${bar}<div class="pf-win__body${bodyCls ? " " + bodyCls : ""}">${inner}</div></div>`;
      const cols = (s.cols || []).map(c => {
        let frame;
        if (c.video) {
          const z = c.zoom != null ? c.zoom : 1.5;
          const vstyle = c.fit ? "" : ` style="object-position:${c.pos || "top right"};transform:scale(${z});transform-origin:top right"`;
          const vid = `<div class="pf-vid${c.fit ? " pf-vid--fit" : ""} js-video-toggle"${c.step ? ` data-step="${c.step}"` : ""}${c.branch ? ` data-branch="${c.branch}"` : ""} title="Click to play"><video src="${c.video}" muted loop playsinline preload="metadata"${vstyle}></video><span class="pf-vid__play" aria-hidden="true"></span></div>`;
          frame = win(vid);
        } else if (c.imgs) {
          const auto = c.auto;
          const anim = `<div class="pf-anim${auto ? " pf-anim--auto" : ""} js-anim-toggle"${c.step ? ` data-step="${c.step}"` : ""} title="Click to play"><img class="pf-anim__a" src="${c.imgs[0]}" alt=""><img class="pf-anim__b" src="${c.imgs[1]}" alt=""><span class="pf-vid__play" aria-hidden="true"></span></div>`;
          frame = win(anim, "pf-win__body--switch");
        } else if (c.img) {
          const simg = `<div class="pf-static js-static-toggle"${c.step ? ` data-step="${c.step}"` : ""}${c.branch ? ` data-branch="${c.branch}"` : ""} title="Click to highlight"><img class="pf-img" src="${c.img}" alt=""${c.pos ? ` style="object-position:${c.pos}"` : ""}></div>`;
          frame = win(simg, "pf-win__body--img");
        } else {
          frame = win(`<span class="ph-tag">FILL IN</span>`);
        }
        const cap = c.title
          ? `<div class="pf-cap pf-cap--titled"><p class="pf-cap__head">${c.e ? `<span class="pf-cap__e">${c.e}</span>` : ""}<span class="pf-cap__title">${esc(c.title)}</span></p><p class="pf-cap__t">${esc(c.cap || "")}</p></div>`
          : `<p class="pf-cap"><span class="pf-cap__e">${c.e || ""}</span><span class="pf-cap__t">${esc(c.cap || "")}</span></p>`;
        return `<div class="pf-col">${frame}${cap}</div>`;
      }).join("");
      const timeline = pfTimelineSVG();
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow s-eyebrow--marked">${(() => {
          const mark = s.eyebrowIcon ? `<img class="chip-img" src="${s.eyebrowIcon}" alt="">` : s.eyebrowEmoji ? `<span class="chip-emoji" aria-hidden="true">${s.eyebrowEmoji}</span>` : "";
          const p = s.eyebrow.split(" · ");
          if (p.length < 2) return mark ? `<span class="jf__chip">${mark}<span>${esc(s.eyebrow)}</span></span>` : esc(s.eyebrow);
          const last = p[p.length - 1];
          const variant = /ai-assisted/i.test(last) ? " jf__chip--ai" : /manual/i.test(last) ? " jf__chip--manual" : "";
          return `<span>${esc(p.slice(0, -1).join(" · "))} ·</span><span class="jf__chip${variant}">${mark}<span>${esc(last)}</span></span>`;
        })()}</p>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        ${s.sub ? `<p class="pf-sub">${esc(s.sub)}</p>` : ""}
        ${s.chipsImg ? `<img class="role-chips-img" src="${s.chipsImg}" alt="">` : ""}
        <div class="pf-cols">${cols}</div>
        <div class="pf-flow">${timeline}</div>`;
    }

    case "converge": {
      const rows = (s.branches || []).map(b =>
        `<div class="cv__row"><span class="jf__chip${/ai-assisted/i.test(b.chip) ? " jf__chip--ai" : /manual/i.test(b.chip) ? " jf__chip--manual" : ""}">${b.icon ? `<img class="chip-img" src="${b.icon}" alt="">` : `<span class="chip-emoji" aria-hidden="true">${b.emoji}</span>`}${esc(b.chip)}</span><span class="cv__label">${esc(b.label)}</span></div>`
      ).join("");
      const conn = `<svg class="cv__conn" viewBox="0 0 200 280" fill="none" aria-hidden="true">
        <path d="M2 58 H130 M0 222 H130 M130 58 V222 M130 140 H190" stroke="#C9CBD3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="198,140 186,133.5 186,146.5" fill="#C9CBD3"/>
      </svg>`;
      const tl = pfTimelineSVG(Object.assign({ simple: true, editBg: null, reviewBg: "#B42318" }, s.timelineOpts));
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        ${s.sub ? `<p class="pf-sub">${esc(s.sub)}</p>` : ""}
        <div class="cv">
          <div class="cv__branches">
            <div class="cv__rows">${rows}</div>
            ${conn}
          </div>
          <div class="cv__media${s.frame ? " cv__media--framed" : ""}"${!s.frame && s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${s.frame
            ? `<div class="pf-win cv__frame"><div class="pf-win__bar"><span class="pf-dot pf-dot--r"></span><span class="pf-dot pf-dot--y"></span><span class="pf-dot pf-dot--g"></span></div><div class="pf-win__body cv__frameview">${s.img ? `<img src="${s.img}" alt="">` : `<span class="ph-tag">FILL IN</span>`}</div></div>`
            : (s.img ? `<img src="${s.img}" alt="">` : `<span class="ph-tag">FILL IN</span>`)}</div>
        </div>
        <div class="pf-flow pf-flow--showcase">${tl}</div>`;
    }

    case "afterdesign": {
      const chip = (b) => `<span class="jf__chip${/ai-assisted/i.test(b.chip) ? " jf__chip--ai" : /manual/i.test(b.chip) ? " jf__chip--manual" : ""}">${b.icon ? `<img class="chip-img" src="${b.icon}" alt="">` : `<span class="chip-emoji" aria-hidden="true">${b.emoji}</span>`}${esc(b.chip)}</span>`;
      const b = s.branches || [];
      const caps = s.caps || [];
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="ad2">
          <div class="ad2__text">
            ${s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="ad2__title">${s.h}</h2>
          </div>
          <div class="ad2__right">
            <div class="ad__cols">
              ${s.beforeLabel ? `<p class="ad__col">${esc(s.beforeLabel)}</p>` : "<span></span>"}
              ${s.afterLabel ? `<p class="ad__col">${esc(s.afterLabel)}</p>` : "<span></span>"}
            </div>
            <div class="ad__media"${s.mediaBg ? ` style="background:${s.mediaBg}"` : ""}>${s.imgs ? `<img class="js-toggle-seq" src="${s.imgs[0]}" data-seq='${JSON.stringify(s.imgs)}' alt="" title="Click to switch" style="cursor:pointer">` : s.img2 ? `<img class="js-toggle-img" src="${s.img}" data-a="${s.img}" data-b="${s.img2}" alt="" title="Click to switch" style="cursor:pointer">` : s.img ? `<img src="${s.img}" alt="">` : `<span class="ph-tag">FILL IN</span>`}${caps[0] ? `<p class="ad__cap ad__cap--r1">${esc(caps[0])}</p>` : ""}${caps[1] ? `<p class="ad__cap ad__cap--r2">${esc(caps[1])}</p>` : ""}</div>
            <div class="ad__rowmark ad__rowmark--top">${b[0] ? chip(b[0]) : ""}</div>
            <div class="ad__rowmark ad__rowmark--btm">${b[1] ? chip(b[1]) : ""}</div>
          </div>
        </div>`;
    }

    case "showcase": {
      const m = s.media || {};
      const a = s.aside;
      const media = `<div class="showcase-media${m.contain ? " showcase-media--contain" : ""}${m.fill ? " showcase-media--fill" : ""}${m.left ? " showcase-media--left" : ""}${m.round ? " showcase-media--round" : ""}"${(m.bg || m.pad) ? ` style="${m.bg ? `background:${m.bg};` : ""}${m.pad ? `padding:${m.pad};` : ""}"` : ""}>${m.reveal ? `<div class="wf-reveal js-slide-reveal" title="Click to switch"><div class="wf-reveal__track"><div class="wf-reveal__panel"><img class="wf-reveal__pm" src="${m.img}" alt=""></div><div class="wf-reveal__panel"><img class="wf-reveal__preview" src="${m.revealImg}" alt=""></div></div></div>` : m.video ? `<div class="sc-vid js-video-toggle" title="Click to play"><video src="${m.video}" muted loop playsinline preload="metadata"></video><span class="pf-vid__play" aria-hidden="true"></span></div>` : m.imgs ? `<img class="js-cycle-img" src="${m.imgs[0]}" data-srcs="${m.imgs.join("||")}" data-i="0" alt="" title="Click to switch" style="cursor:pointer">` : (m.img2 && m.dissolve) ? `<div class="sc-dissolve js-slide-reveal" title="Click to reveal"><img class="sc-dissolve__a" src="${m.img}" alt=""><img class="sc-dissolve__b" src="${m.img2}" alt=""></div>` : m.img2 ? `<img class="js-toggle-img" src="${m.img}" data-a="${m.img}" data-b="${m.img2}" alt="" title="Click to switch" style="cursor:pointer">` : m.img ? `<img src="${m.img}" alt="">` : `<span class="ph-tag${/confirm/i.test(m.tag || "") ? " ph-tag--confirm" : ""}">${esc(m.tag || "FILL IN")}</span><span class="ph-box__txt">${esc(m.txt || "")}</span>`}</div>`;
      const aside = a ? `<div class="showcase-aside">
            ${a.tag ? `<span class="ph-tag${/confirm/i.test(a.tag) ? " ph-tag--confirm" : ""}">${esc(a.tag)}</span>` : ""}
            ${a.h ? `<p class="showcase-aside__h">${esc(a.h)}</p>` : ""}
            ${a.body ? `<p class="showcase-aside__b">${esc(a.body)}</p>` : ""}
            ${a.link ? `<span class="showcase-aside__link">${esc(a.link)}</span>` : ""}
          </div>` : "";
      const tc = s.topChip;
      const topChipHtml = tc ? `<span class="showcase-topchip jf__chip${/ai-assisted/i.test(tc.chip) ? " jf__chip--ai" : /manual/i.test(tc.chip) ? " jf__chip--manual" : ""}">${tc.icon ? `<img class="chip-img" src="${tc.icon}" alt="">` : `<span class="chip-emoji" aria-hidden="true">${tc.emoji}</span>`}${esc(tc.chip)}</span>` : "";
      const titc = s.titleChip;
      const titleChipHtml = titc ? `<span class="jf__chip${/ai-assisted/i.test(titc.chip) ? " jf__chip--ai" : /manual/i.test(titc.chip) ? " jf__chip--manual" : ""}">${titc.icon ? `<img class="chip-img" src="${titc.icon}" alt="">` : titc.emoji ? `<span class="chip-emoji" aria-hidden="true">${titc.emoji}</span>` : ""}${esc(titc.chip)}</span>` : "";
      const titleHtml = `<h2 class="intro-h">${s.h}${s.subInline && s.sub ? ` <span class="intro-h__insub">${s.sub}</span>` : ""}</h2>`;
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${topChipHtml}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        ${titleChipHtml ? `<div class="showcase-titlerow">${titleHtml}${titleChipHtml}</div>` : titleHtml}
        ${s.sub && !s.subInline ? `<p class="showcase-sub${s.subBlack ? " showcase-sub--black" : ""}${s.subSmall ? " showcase-sub--sm" : ""}">${s.sub}</p>` : ""}
        ${s.chipsImg ? `<img class="role-chips-img" src="${s.chipsImg}" alt="">` : ""}
        <div class="showcase-row${a ? "" : " showcase-row--solo"}">${media}${aside}</div>
        ${s.mediaCaps ? `<div class="media-caps">${s.mediaCaps.map(c => `<span>${esc(c)}</span>`).join("")}</div>` : ""}
        ${s.caps ? `<div class="showcase-caps">${s.caps.map(c => `<span class="showcase-cap"><span class="showcase-cap__pos">${esc(c.pos)}</span><span class="showcase-cap__lbl">${esc(c.label)}</span></span>`).join("")}</div>` : ""}
        ${s.mediaCap ? `<p class="showcase-mediacap">${esc(s.mediaCap)}</p>` : ""}
        ${s.timeline ? `<div class="pf-flow pf-flow--showcase">${pfTimelineSVG(Object.assign({ simple: true }, s.timelineOpts))}</div>` : ""}`;
    }

    case "threepanel": {
      const EMO = "\u{1F469}\u{1F3FB}‍\u{1F4BC}";
      const chipCols = (s.flows || []).map(f => `<div class="tp__cc"><span class="jf__chip"><span class="chip-emoji">${EMO}</span>${esc(f.chip)}</span><span class="tp__wt">${esc(f.title)}</span></div>`).join("");
      const srcs = (s.imgs || []);
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        <div class="tp">
          <div class="tp__new">
            ${s.newLabel ? `<p class="tp__lbl">${esc(s.newLabel)}</p>` : ""}
            <div class="tp__chips">${chipCols}</div>
          </div>
          <div class="tp__fig">
            <img class="js-cycle-img tp__img" src="${srcs[0]}" data-srcs="${srcs.join("||")}" data-i="0" alt="" title="Click to switch">
            <div class="tp__old">
              ${s.oldLabel ? `<p class="tp__lbl">${esc(s.oldLabel)}</p>` : ""}
              ${s.oldTitle ? `<p class="tp__ot">${s.oldTitle}</p>` : ""}
            </div>
          </div>
        </div>`;
    }

    case "gallery": {
      const n = (s.cards || []).length || 1;
      const hasCap = (s.cards || []).some(c => c.cap);
      const items = (s.cards || []).map(c =>
        `<div class="gal-item"><div class="gal-card${c.contain ? " gal-card--contain" : ""}"${(c.ar || c.pad || c.bg) ? ` style="${c.ar ? `aspect-ratio:${c.ar};` : ""}${c.pad ? `padding:${c.pad};border:none;` : ""}${c.bg ? `background:${c.bg};` : ""}"` : ""}>${c.video
          ? `<video src="${c.video}" autoplay loop muted playsinline${c.pos ? ` style="object-position:${c.pos}"` : ""}></video>`
          : c.img
          ? `<img src="${c.img}" alt=""${c.top ? ` style="object-position:top"` : ""}>`
          : `<span class="ph-tag${/confirm/i.test(c.tag || "") ? " ph-tag--confirm" : ""}">${esc(c.tag || "FILL IN")}</span><span class="ph-box__txt">${esc(c.txt || "")}</span>`}</div>${c.cap ? `<p class="gal-cap${c.sub ? " gal-cap--step" : ""}">${esc(c.cap)}</p>` : ""}${c.sub ? `<p class="gal-sub">${esc(c.sub)}</p>` : ""}</div>`
      ).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="gal-head">
          <div class="gal-head__text">
            ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
            <h2 class="intro-h">${s.h}</h2>
            ${s.sub ? `<p class="showcase-sub">${s.sub}</p>` : ""}
            ${s.chipsImg ? `<img class="role-chips-img" src="${s.chipsImg}" alt="">` : ""}
          </div>
          ${s.link ? `<span class="gal-link">${esc(s.link)}</span>` : ""}
        </div>
        <div class="gal-row${n <= 2 ? " gal-row--wide" : ""}${hasCap ? " gal-row--masonry" : ""}" style="grid-template-columns:repeat(${n}, 1fr)">${items}</div>`;
    }

    case "exp": {
      const its = s.items || [];
      const rows = its.map((it, idx) => `
        <li class="exp-row${idx === 0 ? " is-active" : ""}" role="button" tabindex="0">
          <span class="exp-left">${esc(it.left || "")}</span>
          <span class="exp-right">${esc(it.right || "")}</span>
        </li>`).join("");
      const layers = its.map((it, idx) => {
        const cls = (it.fit ? " exp-layer--fit" : (it.pad ? " exp-layer--pad" : "")) + (it.flat ? " exp-layer--flat" : "");
        const inner = it.video
          ? `<video class="exp-img" src="${it.video}" autoplay loop muted playsinline${it.radius ? ` style="border-radius:${it.radius}px"` : ""}></video>`
          : it.img
          ? `<img class="exp-img" src="${it.img}" alt=""${it.radius ? ` style="border-radius:${it.radius}px"` : ""}>`
          : `<div class="exp-ph"><span class="ph-tag">FILL IN</span><span class="exp-ph__txt">${esc(it.cap || "")}</span></div>`;
        return `<div class="exp-layer${cls}${idx === 0 ? " is-active" : ""}">${inner}</div>`;
      }).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="exp-col">
          <p class="s-eyebrow exp-eyebrow">${esc(s.eyebrow || "Experience")}</p>
          <ul class="exp-list">${rows}</ul>
        </div>
        <div class="exp-media">${layers}</div>`;
    }

    case "ledger": {
      const paras = (s.paras || []).map(p => `<p class="ldg-para">${esc(p)}</p>`).join("");
      const rows = (s.rows || []).map(r => `<div class="ldg-row"><div class="ldg-row__k">${esc(r.k)}</div><div class="ldg-row__v">${esc(r.v)}</div></div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <div class="ldg">
          <div class="ldg-body">
            <div class="ldg-left">
              <p class="ldg-title">${esc(s.title || "")}</p>
              ${paras}
            </div>
            <div class="ldg-rows">${rows}</div>
          </div>
        </div>`;
    }

    case "stats": {
      const cards = (s.stats || []).map(st => s.topLabel
        ? `<div class="stat-card stat-card--toplabel"${st.bg ? ` style="background:${st.bg}"` : ""}>
          <p class="stat-card__label">${esc(st.label)}</p>
          <div class="stat-card__num">${esc(st.num)}</div>
          <p class="stat-card__sub">${st.sub ? esc(st.sub) : "&nbsp;"}</p>
        </div>`
        : `<div class="stat-card"${st.bg ? ` style="background:${st.bg}"` : ""}>
          <div class="stat-card__num">${esc(st.num)}</div>
          <div class="stat-card__foot">
            <p class="stat-card__label">${esc(st.label)}</p>
            ${st.sub ? `<p class="stat-card__sub">${esc(st.sub)}</p>` : ""}
          </div>
        </div>`).join("");
      const n = (s.stats || []).length;
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        ${s.eyebrowInBody && s.eyebrow ? `<p class="s-eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        <div class="stat-grid" style="grid-template-columns:repeat(${n}, 1fr)">${cards}</div>`;
    }

    case "compare": {
      const cols = (s.cols || []).map(c => `
        <div class="cmp-col">
          <div class="cmp-media">${c.img ? `<img src="${c.img}" alt="">` : ""}</div>
          ${c.label ? `<p class="cmp-label">${esc(c.label)}</p>` : ""}
          ${c.pts ? `<ul class="cmp-list">${c.pts.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
        </div>`).join("");
      return `${s.counter ? `<span class="slide-counter">${esc(s.counter)}</span>` : ""}
        <h2 class="intro-h">${s.h}</h2>
        ${s.sub ? `<p class="showcase-sub">${s.sub}</p>` : ""}
        <div class="cmp-row">${cols}</div>`;
    }

    default:
      return `<h2 class="s-h2">${esc(s.h || "")}</h2>`;
  }
}

function buildSlideEl(s) {
  const el = document.createElement("div");
  el.className = "slide l-" + s.layout;
  if (s.bg) { el.style.background = s.bg; el.classList.add("slide--oncolor"); }
  if (s.bgLight) el.style.background = s.bgLight;
  if (s.wideMedia) el.classList.add("l-split--wide-media");
  if (s.tallMedia) el.classList.add("l-split--tall-media");
  if (s.splitTop) el.classList.add("l-split--top");
  if (s.mediaFull) el.classList.add("l-split--media-full");
  if (s.bigMedia) el.classList.add("l-showcase--big");
  if (s.lowerTitle) el.classList.add("l-showcase--lower");
  if (s.tightTop) el.classList.add("l-showcase--tighttop");
  if (s.topAlign) el.classList.add("slide--top");
  if (s.midAlign) el.classList.add("slide--center");
  if (s.revealSub) el.classList.add("slide--clickbuild");
  el.innerHTML = slideInnerHTML(s);
  if (false && !s.noHeader) {
    const hdr = document.createElement("div");
    hdr.className = "run-header";
    const section = s.section || "Wayfair Internal platform";
    const eyebrowLayouts = ["showcase", "gallery", "compare", "stats", "cover"];
    const right = (s.eyebrow && !s.eyebrowInBody && eyebrowLayouts.includes(s.layout)) ? s.eyebrow : "Portfolio";
    hdr.innerHTML = `<span class="run-header__l">Katherine Swei</span><span class="run-header__c">${section}</span><span class="run-header__r">${right}</span>`;
    el.appendChild(hdr);
  }
  return el;
}

/* mount a slide into a wrapper as a scaled stage-frame */
function mountScaled(wrap, slideEl, scale) {
  wrap.innerHTML = "";
  const frame = document.createElement("div");
  frame.className = "stage-frame";
  frame.style.position = "relative";
  frame.style.width = 1280 * scale + "px";
  frame.style.height = 720 * scale + "px";
  const stage = document.createElement("div");
  stage.className = "stage";
  stage.style.position = "absolute";
  stage.style.top = "0";
  stage.style.left = "0";
  stage.style.transform = "scale(" + scale + ")";
  stage.appendChild(slideEl);
  frame.appendChild(stage);
  wrap.appendChild(frame);
  return frame;
}

function fitScale(container, pad) {
  const w = container.clientWidth - (pad || 0);
  const h = container.clientHeight - (pad || 0);
  return Math.max(0.05, Math.min(w / 1280, h / 720));
}

/* ---------- STATE ---------- */
let deck = null;
let cur = 0;
let toggleState = {}; // per-slide-index: is the alternate view shown? (synced across windows)

/* set playback speed on any video that declares data-speed */
function applyVideoSpeed(scope) {
  if (!scope) return;
  scope.querySelectorAll("video[data-speed]").forEach(v => {
    const rate = parseFloat(v.dataset.speed);
    if (!rate) return;
    const set = () => { try { v.playbackRate = rate; } catch (e) {} };
    set();
    v.addEventListener("loadedmetadata", set, { once: true });
    v.addEventListener("play", set);
  });
}

/* while a showcase demo video plays, pulse the "While editing" + "Review changes"
   timeline steps green together (editing and reviewing happen at the same time) */
function applyTimelineSync(scope, s) {
  if (!scope || !s || s.layout !== "showcase" || !s.timeline) return;
  const media = scope.querySelector(".showcase-media video");
  const tl = scope.querySelector(".pf-flow--showcase .pf-tl");
  if (!media || !tl) return;
  const on = () => tl.classList.add("is-tl-active");
  const off = () => tl.classList.remove("is-tl-active");
  media.addEventListener("playing", on);
  media.addEventListener("play", on);
  media.addEventListener("pause", off);
  media.addEventListener("ended", off);
  if (!media.paused && !media.ended && media.readyState >= 2) on();
}

/* select a chip by default (story + right image swapped in) after a slide mounts */
function applyChipDefault(scope, s) {
  if (!scope || !s || typeof s.chipDefault !== "number") return;
  const chips = scope.querySelectorAll(".chip--click");
  const chip = chips[s.chipDefault];
  if (!chip) return;
  const story = scope.querySelector("[data-chip-story]");
  const main = scope.querySelector(".chip-swap__main");
  const rightItem = scope.querySelectorAll(".cmp2__item")[1];
  const rightImg = rightItem ? rightItem.querySelector(".cmp2__media img") : null;
  chips.forEach(c => c.classList.remove("is-active"));
  chip.classList.add("is-active");
  if (story && main) { story.textContent = chip.dataset.story || ""; story.hidden = false; main.hidden = true; }
  if (rightImg) {
    if (!rightImg.dataset.defaultSrc) rightImg.dataset.defaultSrc = rightImg.getAttribute("src");
    rightImg.src = chip.dataset.img || rightImg.dataset.defaultSrc;
  }
}

/* apply the synced toggle (alt vs base) to a rendered slide inside `scope` */
function applyToggle(scope, i) {
  if (!scope) return;
  const on = !!toggleState[i];
  scope.querySelectorAll(".cmp2--toggle-sync, .js-toggle-dissolve").forEach(el => el.classList.toggle("show-alt", on));
  scope.querySelectorAll(".js-toggle-img").forEach(img => {
    const want = on ? img.dataset.b : img.dataset.a;
    if (want && img.getAttribute("src") !== want) img.src = want;
  });
}

/* ---------- IN-SLIDE BUILD STEPS (synced across windows) ---------- */
let buildState = {}; // per-slide-index: which reveal step is showing
function maxBuildStep(i) {
  const s = deck && deck.slides[i];
  if (!s) return 0;
  if (s.cardBuild) {
    let m = Math.max(0, (s.cards || s.stats || []).length - 1);
    if (s.quotesOverlay) m += 1;
    return m;
  }
  if (s.imgSeq) return Math.max(0, s.imgSeq.length - 1);
  return (s.build || s.figBuild || s.revealSwap || s.revealAnno || s.imgSwap || s.revealImg || s.revealB || s.revealSub) ? 1 : 0;
}
function applyBuild(scope, i) {
  if (!scope) return;
  const step = Math.max(0, Math.min(maxBuildStep(i), buildState[i] || 0));
  scope.querySelectorAll(".tu-grid--build [data-card-idx]").forEach(card => {
    card.classList.toggle("tcard--dim", Number(card.dataset.cardIdx) > step);
  });
  scope.querySelectorAll(".st3-grid--build [data-card-idx]").forEach(card => {
    card.classList.toggle("st3-card--hide", Number(card.dataset.cardIdx) > step);
  });
  const st3Slide = deck && deck.slides[i];
  if (st3Slide && st3Slide.stats) {
    const lastStat = st3Slide.stats.length - 1;
    scope.querySelectorAll(".st3-tail").forEach(t => {
      t.classList.toggle("is-on", step >= lastStat);
    });
    scope.querySelectorAll(".st3-overlay").forEach(o => {
      o.classList.toggle("is-on", step > lastStat);
    });
  }
  scope.querySelectorAll(".figseq__img").forEach(img => {
    try {
      const list = JSON.parse(img.dataset.seq || "[]");
      if (list.length) {
        const want = list[Math.max(0, Math.min(step, list.length - 1))];
        if (want && img.getAttribute("src") !== want) img.src = want;
      }
    } catch (e) {}
  });
  scope.querySelectorAll(".ur-overlay").forEach(o => o.classList.toggle("is-on", step >= 1));
  scope.querySelectorAll(".ur-build, .fig-build, .fig-reveal, .ann-row--reveal, .duo-grid--reveal, .st-reveal").forEach(g => {
    g.classList.toggle("is-step-1", step >= 1);
    g.classList.toggle("is-step-0", step < 1);
    const fimg = g.querySelector(".fig-swap-img");
    if (fimg) {
      const want = step >= 1 ? fimg.dataset.step1 : fimg.dataset.step0;
      if (want && fimg.getAttribute("src") !== want) fimg.src = want;
    }
  });
}
function refreshBuild() {
  if (presentEl.classList.contains("is-active")) {
    applyBuild(presentMode === "plain" ? presentStageWrap : presenterNow, cur);
  } else if (editorEl.classList.contains("is-active")) {
    applyBuild(stageArea, cur);
  }
}

/* ---------- CLICKABLE USER CHIPS (userresult) — swap image + show story ---------- */
let chipUserState = {}; // per-slide-index: active chip name (or undefined)
let wsRevealState = {}; // per-slide-index: is the "one fixed workspace" image clicked (title black)?
function applyChipUser(scope, i) {
  if (!scope) return;
  const active = chipUserState[i];
  const revealed = !!wsRevealState[i];
  scope.querySelectorAll(".ur-grid").forEach(grid => {
    const chips = grid.querySelectorAll(".chip--user");
    chips.forEach(chip => {
      chip.classList.toggle("is-active", !!active && chip.dataset.name === active);
    });
    // title tail is grey unless the workspace image itself was clicked;
    // the workspace column is dimmed only when nothing is selected
    const slide = grid.closest(".slide");
    if (slide && chips.length) {
      slide.classList.toggle("title-gray", !revealed);
      slide.classList.toggle("ws-dim", !revealed && !active);
    }
    const activeChip = active ? grid.querySelector(`.chip--user[data-name="${CSS.escape(active)}"]`) : null;
    const img = grid.querySelector(".ur-media img");
    const media = grid.querySelector(".ur-media");
    const features = grid.querySelector(".ur-features");
    const story = grid.querySelector("[data-chip-user-story]");
    if (activeChip) {
      const want = activeChip.dataset.img || (media && media.dataset.defaultImg);
      if (img && want && img.getAttribute("src") !== want) img.src = want;
      if (features) features.hidden = true;
      if (story) { story.textContent = activeChip.dataset.story || ""; story.hidden = false; }
    } else {
      const def = media && media.dataset.defaultImg;
      if (img && def && img.getAttribute("src") !== def) img.src = def;
      if (features) features.hidden = false;
      if (story) { story.hidden = true; story.textContent = ""; }
    }
  });
}
function refreshChipUser() {
  if (presentEl.classList.contains("is-active")) {
    applyChipUser(presentMode === "plain" ? presentStageWrap : presenterNow, cur);
  } else if (editorEl.classList.contains("is-active")) {
    applyChipUser(stageArea, cur);
  }
}

/* ---------- MATRIX3 — click a direction to expand its detail view ---------- */
let matrixState = {}; // per-slide-index: open direction index (or undefined)
function applyMatrix(scope, i) {
  if (!scope) return;
  const open = matrixState[i];
  scope.querySelectorAll(".mx3-wrap").forEach(wrap => {
    const isOpen = open != null;
    const grid = wrap.querySelector(".mx3");
    if (grid) grid.hidden = isOpen;
    const slide = wrap.closest(".slide");
    if (slide) slide.classList.toggle("mx3-open", isOpen);
    wrap.querySelectorAll(".mx3-detail").forEach(d => {
      d.hidden = !(isOpen && String(open) === d.dataset.detail);
    });
  });
}
function refreshMatrix() {
  if (presentEl.classList.contains("is-active")) {
    applyMatrix(presentMode === "plain" ? presentStageWrap : presenterNow, cur);
  } else if (editorEl.classList.contains("is-active")) {
    applyMatrix(stageArea, cur);
  }
}

/* ---------- IMAGE SEQUENCE — click to reveal the next annotated image (pops in) ---------- */
let seqState = {}; // per-slide-index: current step in the image sequence
function applySeq(scope, i) {
  if (!scope) return;
  scope.querySelectorAll(".js-toggle-seq").forEach(img => {
    let list = [];
    try { list = JSON.parse(img.dataset.seq || "[]"); } catch (e) {}
    if (!list.length) return;
    const n = list.length;
    const step = (((seqState[i] || 0) % n) + n) % n;
    const want = list[step];
    if (want && img.getAttribute("src") !== want) {
      img.src = want; // instant swap, no animation
    }
  });
}
function refreshSeq() {
  if (presentEl.classList.contains("is-active")) {
    applySeq(presentMode === "plain" ? presentStageWrap : presenterNow, cur);
  } else if (editorEl.classList.contains("is-active")) {
    applySeq(stageArea, cur);
  }
}

/* ---------- ELEMENTS ---------- */
const startEl = document.getElementById("start");
const editorEl = document.getElementById("editor");
const railEl = document.getElementById("rail");
const stageArea = document.getElementById("stageArea");
const notesArea = document.getElementById("notesArea");
const deckTitleEl = document.getElementById("deckTitle");

/* ---------- NOTES PERSISTENCE ---------- */
// Prefer a slide's stable id so notes never misalign when slides are added/removed/reordered.
// Falls back to index for decks whose slides have no id (Core/Blocky).
function slideKeyPart(i) { const s = deck.slides[i]; return (s && s.id) ? ("id_" + s.id) : i; }
function notesKey(i) { return `ksp_notes_${deck.id}_${slideKeyPart(i)}`; }
function getNotes(i) {
  try {
    const saved = localStorage.getItem(notesKey(i));
    // treat an empty saved override as "not set" so the code default shows through
    if (saved != null && saved !== "") return saved;
  } catch (e) {}
  return deck.slides[i].notes || "";
}
function setNotes(i, val) {
  try { localStorage.setItem(notesKey(i), val); } catch (e) {}
}

/* ---------- PRIVATE PER-SLIDE COMMENT THREAD (localStorage, never exported/presented) ---------- */
function commentKey(i) { return `ksp_comments_${deck.id}_${slideKeyPart(i)}`; }
function getComments(i) {
  try {
    const raw = localStorage.getItem(commentKey(i));
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function saveComments(i, arr) {
  try {
    if (arr && arr.length) localStorage.setItem(commentKey(i), JSON.stringify(arr));
    else localStorage.removeItem(commentKey(i));
  } catch (e) {}
}
function addComment(i, text) {
  const t = (text || "").trim();
  if (!t) return;
  const arr = getComments(i);
  arr.push({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 7), text: t, ts: Date.now() });
  saveComments(i, arr);
}
function deleteComment(i, id) {
  saveComments(i, getComments(i).filter(c => c.id !== id));
}

/* ---------- SKIP STATE (per slide, persisted per deck) ---------- */
function skipKey() { return `ksp_skip_${deck.id}`; }
function saveSkips() {
  try {
    const idx = deck.slides.map((s, i) => (s._skip ? i : -1)).filter(i => i >= 0);
    localStorage.setItem(skipKey(), JSON.stringify(idx));
  } catch (e) {}
}
function loadSkips() {
  try {
    const raw = localStorage.getItem(skipKey());
    if (!raw) return;
    const idx = JSON.parse(raw);
    if (Array.isArray(idx)) idx.forEach(i => { if (deck.slides[i]) deck.slides[i]._skip = true; });
  } catch (e) {}
}
function isSkipped(i) { return !!(deck.slides[i] && deck.slides[i]._skip); }
function setSkipped(i, val) { if (deck.slides[i]) { deck.slides[i]._skip = !!val; saveSkips(); } }
function visibleIndices() { return deck.slides.map((_, i) => i).filter(i => !isSkipped(i)); }
// numbering that skips skipped slides: "–" if skipped, else its 1-based position among visible slides
function visibleNumber(i) {
  if (isSkipped(i)) return "–";
  let n = 0;
  for (let k = 0; k <= i; k++) if (!isSkipped(k)) n++;
  return String(n);
}

/* ---------- STRUCTURAL EDITS (this session) ---------- */
// snapshot every slide's effective note (localStorage override or code default)
function readAllNotes() { return deck.slides.map((_, i) => getNotes(i)); }
// persist a reordered notes array back to localStorage (never destroys — only remaps)
function writeAllNotes(arr) {
  arr.forEach((val, i) => {
    try {
      if (val != null && val !== "") localStorage.setItem(notesKey(i), val);
      else localStorage.removeItem(notesKey(i));
    } catch (e) {}
  });
  // clear stale keys past the new end so a shortened deck doesn't keep orphans
  for (let i = arr.length; i < arr.length + 12; i++) { try { localStorage.removeItem(notesKey(i)); } catch (e) {} }
  // mirror onto the in-memory objects too, so notes survive within this session
  deck.slides.forEach((s, i) => { if (arr[i] != null) s.notes = arr[i]; });
}
// private comment threads follow the same reorder/never-destroy rules as notes
function readAllComments() { return deck.slides.map((_, i) => getComments(i)); }
function writeAllComments(arr) {
  arr.forEach((val, i) => saveComments(i, val));
  for (let i = arr.length; i < arr.length + 12; i++) { try { localStorage.removeItem(commentKey(i)); } catch (e) {} }
}
/* Persist the deck's slide structure so UI add/delete/reorder survives a refresh.
   Guarded by a hash of the pristine source slides: if the source file changes
   (Claude edits app.js), the stale structure is dropped and the file wins. */
function structKey(id) { return `ksp_struct_${id}`; }
function persistStruct() {
  if (!deck || !deck._srcHash) return;
  try { localStorage.setItem(structKey(deck.id), JSON.stringify({ srcHash: deck._srcHash, slides: deck.slides })); } catch (e) {}
}
function restoreStruct() {
  if (!deck || !deck._srcHash) return;
  try {
    const raw = localStorage.getItem(structKey(deck.id));
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.srcHash === deck._srcHash && Array.isArray(saved.slides) && saved.slides.length) {
      deck.slides = saved.slides;            // apply the user's saved structure
    } else {
      localStorage.removeItem(structKey(deck.id)); // source changed → drop stale copy, file wins
    }
  } catch (e) {}
}
function newSlideId() { return "ui" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function createSlideAfter(i) {
  const notes = readAllNotes();
  const comments = readAllComments();
  notes.splice(i + 1, 0, "");
  comments.splice(i + 1, 0, "");
  deck.slides.splice(i + 1, 0, { layout: "blank", notes: "", id: newSlideId() });
  writeAllNotes(notes);
  writeAllComments(comments);
  saveSkips();
  persistStruct();
  toggleState = {};
  renderRail(); selectSlide(i + 1);
  toast("New slide added");
}
function deleteSlide(i) {
  if (deck.slides.length <= 1) { toast("Can't delete the only slide"); return; }
  const notes = readAllNotes();
  const comments = readAllComments();
  notes.splice(i, 1);
  comments.splice(i, 1);
  deck.slides.splice(i, 1);
  writeAllNotes(notes);
  writeAllComments(comments);
  saveSkips();
  persistStruct();
  toggleState = {};
  renderRail(); selectSlide(Math.min(i, deck.slides.length - 1));
  toast("Slide deleted");
}
function moveSlide(i, dir) {
  const j = i + dir;
  if (j < 0 || j >= deck.slides.length) return;
  const notes = readAllNotes();
  const comments = readAllComments();
  const [nv] = notes.splice(i, 1); notes.splice(j, 0, nv);
  const [cv] = comments.splice(i, 1); comments.splice(j, 0, cv);
  const [s] = deck.slides.splice(i, 1);
  deck.slides.splice(j, 0, s);
  writeAllNotes(notes);
  writeAllComments(comments);
  saveSkips();
  persistStruct();
  toggleState = {};
  renderRail(); selectSlide(j);
}

/* ---------- DECK SWITCHER ---------- */
function renderStart() {
  const grid = document.getElementById("deckGrid");
  grid.innerHTML = "";
  Object.values(DECKS).forEach(d => {
    const card = document.createElement("button");
    card.className = "deck-card";
    card.innerHTML = `
      <div class="deck-card__thumb">${mediaImg(d.thumb)}</div>
      <div class="deck-card__body">
        <p class="deck-card__kicker">${d.kicker}</p>
        <p class="deck-card__name">${d.name}</p>
        <p class="deck-card__meta">${d.meta}</p>
        ${d.locked ? `<span class="deck-card__badge">Storyline pending</span>` : `<span class="deck-card__badge">${d.slides.length} slides · ready</span>`}
      </div>`;
    card.addEventListener("click", () => openDeck(d.id));
    grid.appendChild(card);
  });
}

function openDeck(id, slide) {
  deck = DECKS[id];
  restoreStruct();        // re-apply any saved UI structure (add/delete/reorder) for this deck
  cur = 0;
  toggleState = {};
  buildState = {};
  chipUserState = {};
  wsRevealState = {};
  matrixState = {};
  seqState = {};
  startEl.style.display = "none";
  editorEl.classList.add("is-active");
  try { localStorage.setItem("ksp_last_deck", id); } catch (e) {}
  loadSkips();
  deckTitleEl.innerHTML = `${deck.name} <span>· ${visibleIndices().length} slides</span>`;
  renderRail();
  selectSlide(slide || 0);
}

function backToStart() {
  editorEl.classList.remove("is-active");
  startEl.style.display = "grid";
  deck = null;
  try { localStorage.removeItem("ksp_last_deck"); localStorage.removeItem("ksp_last_slide"); } catch (e) {}
}

/* ---------- RAIL (navigator) ---------- */
function renderRail() {
  railEl.innerHTML = `<p class="nav-rail__label">Slides</p>`;
  deck.slides.forEach((s, i) => {
    const t = document.createElement("button");
    t.className = "thumb";
    t.dataset.i = i;
    t.classList.toggle("thumb--skipped", isSkipped(i));
    const wrap = document.createElement("div");
    wrap.className = "thumb__stage-wrap";
    const railScale = (railEl.clientWidth - 24 - 4) / 1280;
    mountScaled(wrap, buildSlideEl(s), Math.max(0.05, railScale));
    // Thumbnails are for navigation only — keep their videos from decoding in the
    // background (dozens looping at once starve the screen-share/camera encoder).
    wrap.querySelectorAll("video").forEach(v => {
      v.removeAttribute("autoplay");
      v.removeAttribute("loop");
      v.autoplay = false;
      v.loop = false;
      v.preload = "none";
      try { v.pause(); } catch (e) {}
    });
    t.innerHTML = `<span class="thumb__num">${visibleNumber(i)}</span>
      <span class="thumb__skip-badge">Skipped</span>
      <span class="thumb__cmt-dot"${getComments(i).length ? "" : " hidden"} title="Has comments"></span>`;
    t.appendChild(wrap);
    t.addEventListener("click", () => selectSlide(i));
    t.addEventListener("contextmenu", (e) => openThumbCtx(e, i));
    railEl.appendChild(t);
  });
  markActiveThumb();
  deckTitleEl.innerHTML = `${deck.name} <span>· ${visibleIndices().length} slides</span>`;
}

/* ---------- RAIL RIGHT-CLICK MENU ---------- */
const ctxMenu = document.createElement("div");
ctxMenu.className = "ctx-menu";
ctxMenu.hidden = true;
document.body.appendChild(ctxMenu);
let ctxIndex = -1;
function openThumbCtx(e, i) {
  e.preventDefault();
  ctxIndex = i;
  ctxMenu.innerHTML = `
    <button class="ctx-item" data-act="skip">${isSkipped(i) ? "Unskip slide" : "Skip slide"}</button>
    <button class="ctx-item" data-act="new">Create new slide</button>
    <div class="ctx-sep"></div>
    <button class="ctx-item" data-act="up"${i === 0 ? " disabled" : ""}>Move up</button>
    <button class="ctx-item" data-act="down"${i === deck.slides.length - 1 ? " disabled" : ""}>Move down</button>
    <div class="ctx-sep"></div>
    <button class="ctx-item ctx-item--danger" data-act="delete">Delete slide</button>`;
  ctxMenu.hidden = false;
  const mw = ctxMenu.offsetWidth, mh = ctxMenu.offsetHeight;
  ctxMenu.style.left = Math.max(8, Math.min(e.clientX, window.innerWidth - mw - 8)) + "px";
  ctxMenu.style.top = Math.max(8, Math.min(e.clientY, window.innerHeight - mh - 8)) + "px";
}
function closeCtx() { ctxMenu.hidden = true; ctxIndex = -1; }
ctxMenu.addEventListener("click", (e) => {
  const btn = e.target.closest(".ctx-item");
  if (!btn || btn.disabled) return;
  const act = btn.dataset.act, i = ctxIndex;
  closeCtx();
  if (i < 0) return;
  if (act === "skip") {
    setSkipped(i, !isSkipped(i));
    renderRail(); // re-render so numbers renumber and skipped shows "–"
  }
  else if (act === "new") createSlideAfter(i);
  else if (act === "delete") deleteSlide(i);
  else if (act === "up") moveSlide(i, -1);
  else if (act === "down") moveSlide(i, 1);
});
document.addEventListener("click", (e) => { if (!ctxMenu.hidden && !ctxMenu.contains(e.target)) closeCtx(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCtx(); });
function markActiveThumb() {
  railEl.querySelectorAll(".thumb").forEach(t => {
    t.classList.toggle("is-active", Number(t.dataset.i) === cur);
  });
}

/* ---------- MAIN STAGE ---------- */
function renderMain() {
  const scale = fitScale(stageArea, 48);
  mountScaled(stageArea, buildSlideEl(deck.slides[cur]), scale);
  applyToggle(stageArea, cur);
  applyVideoSpeed(stageArea);
  applyChipDefault(stageArea, deck.slides[cur]);
  applyTimelineSync(stageArea, deck.slides[cur]);
  applyBuild(stageArea, cur);
  applyChipUser(stageArea, cur);
  applyMatrix(stageArea, cur);
  applySeq(stageArea, cur);
}

function selectSlide(i) {
  cur = Math.max(0, Math.min(deck.slides.length - 1, i));
  renderMain();
  markActiveThumb();
  notesArea.value = getNotes(cur);
  renderComments();
  try { localStorage.setItem("ksp_last_slide", String(cur)); } catch (e) {}
  const active = railEl.querySelector(".thumb.is-active");
  if (active) active.scrollIntoView({ block: "nearest" });
}

notesArea.addEventListener("input", () => setNotes(cur, notesArea.value));

/* ---------- COMMENT PANEL (per-slide thread) ---------- */
const commentBtn = document.getElementById("commentBtn");
const commentPanel = document.getElementById("commentPanel");
const commentList = document.getElementById("commentList");
const commentForm = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentBadge = document.getElementById("commentBadge");
const commentSlideLabel = document.getElementById("commentSlideLabel");

function relTime(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return m + "m ago";
  const h = Math.floor(m / 60);
  if (h < 24) return h + "h ago";
  const d = Math.floor(h / 24);
  if (d < 7) return d + "d ago";
  return new Date(ts).toLocaleDateString();
}
function renderComments() {
  if (!commentList) return;
  const items = getComments(cur);
  commentList.innerHTML = items.length
    ? items.map(c => `<div class="cmt-item" data-id="${c.id}">
        <div class="cmt-item__body">
          <div class="cmt-item__meta"><span class="cmt-item__who">You</span><span class="cmt-item__time">${esc(relTime(c.ts))}</span></div>
          <p class="cmt-item__text">${esc(c.text)}</p>
        </div>
        <button class="cmt-item__del" data-del="${c.id}" title="Delete comment" aria-label="Delete comment">🗑</button>
      </div>`).join("")
    : `<p class="cmt-empty">No comments yet. Add one below.</p>`;
  // badge on the toolbar button
  if (commentBadge) {
    if (items.length) { commentBadge.textContent = String(items.length); commentBadge.hidden = false; }
    else commentBadge.hidden = true;
  }
  if (commentSlideLabel) commentSlideLabel.textContent = "Slide " + visibleNumber(cur);
  // sync the rail dot for the current slide
  const dot = railEl && railEl.querySelector(`.thumb[data-i="${cur}"] .thumb__cmt-dot`);
  if (dot) dot.hidden = !items.length;
}
function openComments() {
  commentPanel.hidden = false;
  commentBtn.setAttribute("aria-expanded", "true");
  renderComments();
  setTimeout(() => commentInput && commentInput.focus(), 0);
}
function closeComments() {
  commentPanel.hidden = true;
  commentBtn.setAttribute("aria-expanded", "false");
}
if (commentBtn) {
  commentBtn.addEventListener("click", () => { commentPanel.hidden ? openComments() : closeComments(); });
  document.getElementById("commentClose").addEventListener("click", closeComments);
  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addComment(cur, commentInput.value);
    commentInput.value = "";
    renderComments();
    markActiveThumb();
  });
  commentList.addEventListener("click", (e) => {
    const del = e.target.closest("[data-del]");
    if (!del) return;
    deleteComment(cur, del.getAttribute("data-del"));
    renderComments();
    markActiveThumb();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !commentPanel.hidden) closeComments(); });
}

/* collapse / expand the presenter-notes dock */
document.getElementById("notesToggle").addEventListener("click", (e) => {
  const collapsed = editorEl.classList.toggle("notes-collapsed");
  e.currentTarget.textContent = collapsed ? "Show notes" : "Hide notes";
  e.currentTarget.setAttribute("aria-expanded", String(!collapsed));
  renderMain();
});

/* ---------- PRESENT MODE ---------- */
const presentEl = document.getElementById("present");
const presentStageWrap = document.getElementById("presentStageWrap");
const presenterNow = document.getElementById("presenterNow");
const presenterNext = document.getElementById("presenterNext");
const presenterNotes = document.getElementById("presenterNotes");
const presentCounter = document.getElementById("presentCounter");
const presenterClock = document.getElementById("presenterClock");
let presentMode = null;
let clockTimer = null, clockStart = 0, clockElapsed = 0, clockRunning = false;

/* cross-window sync (presenter notes window  <->  shareable audience window) */
let audienceWin = null;
let bc = null;
try { bc = new BroadcastChannel("ksp_present"); } catch (e) {}
const IS_AUDIENCE = new URLSearchParams(location.search).get("audience") === "1";
function broadcastSync() {
  if (bc && deck) bc.postMessage({ type: "sync", deckId: deck.id, cur: cur, toggle: toggleState, build: buildState, chipUser: chipUserState, wsReveal: wsRevealState, matrix: matrixState, seq: seqState, slides: deck.slides });
}
function applySync(m) {
  if (!m || !DECKS[m.deckId]) return;
  deck = DECKS[m.deckId];
  // adopt the presenter's live slide order/content so indices line up across windows
  if (Array.isArray(m.slides)) deck.slides = m.slides;
  cur = Math.max(0, Math.min(deck.slides.length - 1, m.cur));
  if (m.toggle) toggleState = m.toggle;
  if (m.build) buildState = m.build;
  if (m.chipUser) chipUserState = m.chipUser;
  if (m.wsReveal) wsRevealState = m.wsReveal;
  if (m.matrix) matrixState = m.matrix;
  if (m.seq) seqState = m.seq;
  if (presentEl.classList.contains("is-active")) { renderPresent(); refreshBuild(); refreshChipUser(); refreshMatrix(); refreshSeq(); }
}
if (bc) {
  bc.onmessage = (e) => {
    const m = e.data || {};
    if (m.type === "sync") applySync(m);
    else if (m.type === "hello" && !IS_AUDIENCE) broadcastSync();
    else if (m.type === "bye" && IS_AUDIENCE) { try { window.close(); } catch (_) {} }
  };
}

function openAudienceWindow() {
  try { audienceWin = window.open(location.pathname + "?audience=1", "ksp_audience", "width=1280,height=760"); } catch (e) { audienceWin = null; }
  if (!audienceWin) { toast("Allow pop-ups to open the shareable slide window."); return; }
  try { audienceWin.focus(); } catch (e) {}
  setTimeout(broadcastSync, 300);
}

function startPresent(mode) {
  presentMode = mode;
  presentEl.classList.add("is-active");
  presentEl.classList.toggle("present--notes", mode === "notes");
  // never start on a skipped slide
  if (isSkipped(cur)) {
    const vis = visibleIndices();
    if (vis.length) cur = vis.find(i => i >= cur) ?? vis[0];
  }
  const shareBtn = document.getElementById("present-share");
  if (shareBtn) shareBtn.hidden = mode !== "notes";
  const pauseBtn = document.getElementById("present-pause");
  const resetBtn = document.getElementById("present-reset");
  if (pauseBtn) pauseBtn.hidden = mode !== "notes";
  if (resetBtn) resetBtn.hidden = mode !== "notes";
  if (mode === "notes") {
    // open a separate clean slide window to share on Zoom / Google Meet
    openAudienceWindow();
    startClock();
  } else {
    if (presentEl.requestFullscreen) presentEl.requestFullscreen().catch(() => {});
  }
  renderPresent();
  broadcastSync();
}
function stopPresent() {
  presentEl.classList.remove("is-active");
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  stopClock();
  if (bc) bc.postMessage({ type: "bye" });
  if (audienceWin && !audienceWin.closed) { try { audienceWin.close(); } catch (e) {} }
  audienceWin = null;
}
function fmtClock(ms) {
  const s = Math.floor(ms / 1000);
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function renderClock() {
  const ms = clockElapsed + (clockRunning ? Date.now() - clockStart : 0);
  presenterClock.textContent = fmtClock(ms);
}
function updatePauseBtn() {
  const b = document.getElementById("present-pause");
  if (b) b.textContent = clockRunning ? "⏸ Pause" : "▶ Resume";
  presenterClock.classList.toggle("is-paused", !clockRunning);
}
function startClock() {
  stopClock();
  clockElapsed = 0; clockStart = Date.now(); clockRunning = true;
  renderClock();
  clockTimer = setInterval(renderClock, 250);
  updatePauseBtn();
}
function pauseClock() {
  if (!clockRunning) return;
  clockElapsed += Date.now() - clockStart;
  clockRunning = false;
  renderClock(); updatePauseBtn();
}
function resumeClock() {
  if (clockRunning) return;
  clockStart = Date.now(); clockRunning = true;
  if (!clockTimer) clockTimer = setInterval(renderClock, 250);
  renderClock(); updatePauseBtn();
}
function toggleClock() { clockRunning ? pauseClock() : resumeClock(); }
function resetClock() {
  clockElapsed = 0; clockStart = Date.now();
  renderClock(); updatePauseBtn();
}
function stopClock() { if (clockTimer) { clearInterval(clockTimer); clockTimer = null; } clockRunning = false; }

function renderPresent() {
  const vis = visibleIndices();
  const pos = vis.indexOf(cur);
  presentCounter.textContent = (pos >= 0 ? pos + 1 : "–") + " / " + vis.length;
  if (presentMode === "plain") {
    mountScaled(presentStageWrap, buildSlideEl(deck.slides[cur]), fitScale(presentEl, 0));
    applyToggle(presentStageWrap, cur);
    applyVideoSpeed(presentStageWrap);
    applyChipDefault(presentStageWrap, deck.slides[cur]);
    applyTimelineSync(presentStageWrap, deck.slides[cur]);
    applyBuild(presentStageWrap, cur);
    applyChipUser(presentStageWrap, cur);
    applyMatrix(presentStageWrap, cur);
    applySeq(presentStageWrap, cur);
  } else {
    mountScaled(presenterNow, buildSlideEl(deck.slides[cur]), fitScale(presenterNow, 24));
    applyToggle(presenterNow, cur);
    applyVideoSpeed(presenterNow);
    applyChipDefault(presenterNow, deck.slides[cur]);
    applyTimelineSync(presenterNow, deck.slides[cur]);
    applyBuild(presenterNow, cur);
    applyChipUser(presenterNow, cur);
    applyMatrix(presenterNow, cur);
    applySeq(presenterNow, cur);
    const nextIdx = Math.min(deck.slides.length - 1, cur + 1);
    if (cur + 1 < deck.slides.length) {
      mountScaled(presenterNext, buildSlideEl(deck.slides[nextIdx]), Math.max(0.05, presenterNext.clientWidth / 1280));
      applyToggle(presenterNext, nextIdx);
    } else {
      presenterNext.innerHTML = `<div style="aspect-ratio:16/9;display:grid;place-items:center;color:#6b675f;background:#000;border-radius:8px;font-size:14px">End of deck</div>`;
    }
    presenterNotes.textContent = getNotes(cur);
  }
}

function presentNav(dir) {
  // advance/retreat an in-slide build step before changing slides
  const maxB = maxBuildStep(cur);
  const step = buildState[cur] || 0;
  if (dir > 0 && step < maxB) { buildState[cur] = step + 1; refreshBuild(); broadcastSync(); return; }
  if (dir < 0 && step > 0) { buildState[cur] = step - 1; refreshBuild(); broadcastSync(); return; }
  let n = cur + dir;
  while (n >= 0 && n < deck.slides.length && isSkipped(n)) n += dir;
  if (n < 0 || n >= deck.slides.length) return;
  cur = n;
  // entering forward starts at first reveal; entering backward starts fully revealed
  buildState[cur] = dir < 0 ? maxBuildStep(cur) : 0;
  renderPresent();
  markActiveThumb();
  notesArea.value = getNotes(cur);
  broadcastSync();
}

/* ---------- KEYBOARD ---------- */
document.addEventListener("keydown", (e) => {
  if (IS_AUDIENCE && e.key === "Escape") { try { window.close(); } catch (_) {} return; }
  if (presentEl.classList.contains("is-active")) {
    if (["ArrowRight", "ArrowDown", " ", "PageDown"].includes(e.key)) { e.preventDefault(); presentNav(1); }
    else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); presentNav(-1); }
    else if (e.key === "Escape") stopPresent();
    else if (e.key === "Home") { const vis = visibleIndices(); if (vis.length) { cur = vis[0]; renderPresent(); markActiveThumb(); broadcastSync(); } }
    else if (e.key === "End") { const vis = visibleIndices(); if (vis.length) { cur = vis[vis.length - 1]; renderPresent(); markActiveThumb(); broadcastSync(); } }
    else if ((e.key === "p" || e.key === "P") && presentMode === "notes") { e.preventDefault(); toggleClock(); }
    return;
  }
  if (!editorEl.classList.contains("is-active")) return;
  if (document.activeElement === notesArea) return;
  if (["ArrowRight", "ArrowDown"].includes(e.key)) { e.preventDefault(); selectSlide(cur + 1); }
  else if (["ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); selectSlide(cur - 1); }
});

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && presentEl.classList.contains("is-active")) {
    presentEl.classList.remove("is-active");
    stopClock();
    selectSlide(cur);
  }
});

/* ---------- RESIZE ---------- */
let rt = null;
window.addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(() => {
    if (presentEl.classList.contains("is-active")) renderPresent();
    else if (editorEl.classList.contains("is-active")) renderMain();
  }, 120);
});

/* ---------- BUTTON WIRING ---------- */
document.getElementById("backBtn").addEventListener("click", backToStart);
document.getElementById("presentBtn").addEventListener("click", () => startPresent("plain"));
document.getElementById("presentNotesBtn").addEventListener("click", () => startPresent("notes"));
document.getElementById("exportBtn").addEventListener("click", exportPptx);
document.getElementById("present-prev").addEventListener("click", () => presentNav(-1));
document.getElementById("present-next").addEventListener("click", () => presentNav(1));
document.getElementById("present-exit").addEventListener("click", stopPresent);
document.getElementById("present-share").addEventListener("click", openAudienceWindow);
document.getElementById("present-pause").addEventListener("click", toggleClock);
document.getElementById("present-reset").addEventListener("click", resetClock);
presenterClock.addEventListener("click", toggleClock);

/* click-to-switch media — state-driven so it syncs to the shared audience window */
document.addEventListener("click", (e) => {
  const el = e.target.closest(".cmp2--toggle-sync, .js-toggle-img, .js-toggle-dissolve");
  if (!el || el.closest(".nav-rail")) return; // ignore tiny rail previews
  toggleState[cur] = !toggleState[cur];
  const scope = el.closest("#presenterNow, #presentStageWrap, #stageArea") || document;
  applyToggle(scope, cur);
  broadcastSync();
});

/* click-to-cycle media: advance through a list of images, wrapping back to the first */
document.addEventListener("click", (e) => {
  const img = e.target.closest(".js-cycle-img");
  if (!img || img.closest(".nav-rail")) return;
  const srcs = (img.dataset.srcs || "").split("||").filter(Boolean);
  if (srcs.length < 2) return;
  const next = ((parseInt(img.dataset.i, 10) || 0) + 1) % srcs.length;
  img.dataset.i = next;
  img.src = srcs[next];
});

/* click a user chip to swap the workspace image + show that user's story (title stays grey) */
document.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip--user");
  if (!chip || chip.closest(".nav-rail")) return;
  const name = chip.dataset.name;
  chipUserState[cur] = (chipUserState[cur] === name) ? undefined : name;
  wsRevealState[cur] = false; // chip selection is exclusive with the image reveal
  refreshChipUser();
  broadcastSync();
});

/* click the "one fixed workspace" image itself to make the title black (click again to revert) */
document.addEventListener("click", (e) => {
  const media = e.target.closest(".ur-media[data-default-img]");
  if (!media || media.closest(".nav-rail")) return;
  wsRevealState[cur] = !wsRevealState[cur];
  chipUserState[cur] = undefined; // image reveal is exclusive with a selected chip
  refreshChipUser();
  broadcastSync();
});

/* image sequence: click the image to reveal the next annotated version (pops in) */
document.addEventListener("click", (e) => {
  const img = e.target.closest(".js-toggle-seq");
  if (!img || img.closest(".nav-rail")) return;
  seqState[cur] = (seqState[cur] || 0) + 1;
  refreshSeq();
  broadcastSync();
});

/* matrix3: click a direction to expand it, or the next-direction link to advance */
document.addEventListener("click", (e) => {
  if (e.target.closest(".nav-rail")) return;
  if (e.target.closest("[data-mx-all]")) {
    matrixState[cur] = undefined;
    refreshMatrix();
    broadcastSync();
    return;
  }
  const next = e.target.closest("[data-mx-next]");
  if (next) {
    matrixState[cur] = Number(next.dataset.mxNext);
    refreshMatrix();
    broadcastSync();
    return;
  }
  const col = e.target.closest(".mx3__col--click");
  if (!col) return;
  matrixState[cur] = Number(col.dataset.dir);
  refreshMatrix();
  broadcastSync();
});

/* click a build slide to advance/cycle its reveal step (for previewing in the editor) */
document.addEventListener("click", (e) => {
  const g = e.target.closest(".ur-grid--build, .ur-media--reveal, .fig-build, .tu-grid--build, .st3-grid--build, .fig-reveal, .ann-row--reveal, .figseq, .duo-grid--reveal, .slide--clickbuild");
  if (!g || g.closest(".nav-rail")) return;
  const maxB = maxBuildStep(cur);
  buildState[cur] = ((buildState[cur] || 0) >= maxB) ? 0 : (buildState[cur] || 0) + 1;
  refreshBuild();
  broadcastSync();
});

/* click a chip to swap the panel's table with that user's story (click again to revert) */
document.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip--click");
  if (!chip || chip.closest(".nav-rail")) return;
  const item = chip.closest(".slide");
  if (!item) return;
  const story = item.querySelector("[data-chip-story]");
  const main = item.querySelector(".chip-swap__main");
  if (!story || !main) return;
  const wasActive = chip.classList.contains("is-active");
  item.querySelectorAll(".chip--click").forEach(c => c.classList.remove("is-active"));
  const rightImg = (item.querySelectorAll(".cmp2__item")[1] || {}).querySelector
    ? item.querySelectorAll(".cmp2__item")[1].querySelector(".cmp2__media img")
    : null;
  if (rightImg && !rightImg.dataset.defaultSrc) rightImg.dataset.defaultSrc = rightImg.getAttribute("src");
  if (wasActive) {
    story.hidden = true; main.hidden = false;
    if (rightImg) rightImg.src = rightImg.dataset.defaultSrc;
  } else {
    chip.classList.add("is-active");
    story.textContent = chip.dataset.story || "";
    story.hidden = false; main.hidden = true;
    if (rightImg) rightImg.src = chip.dataset.img || rightImg.dataset.defaultSrc;
  }
});

/* click an experience row → bold it, crossfade to that layer's image/placeholder */
function selectExpRow(row) {
  const slide = row.closest(".slide");
  if (!slide) return;
  const rows = [...slide.querySelectorAll(".exp-row")];
  const idx = rows.indexOf(row);
  if (idx < 0) return;
  rows.forEach(r => r.classList.remove("is-active"));
  row.classList.add("is-active");
  slide.querySelectorAll(".exp-layer").forEach((l, i) => l.classList.toggle("is-active", i === idx));
}
document.addEventListener("click", (e) => {
  const row = e.target.closest(".exp-row");
  if (!row || row.closest(".nav-rail")) return;
  selectExpRow(row);
});
/* click a slide-reveal media → toggle the slide's revealed state (crossfade + sub turns black) */
document.addEventListener("click", (e) => {
  const rev = e.target.closest(".js-slide-reveal");
  if (!rev || rev.closest(".nav-rail")) return;
  const slide = rev.closest(".slide");
  if (slide) slide.classList.toggle("is-revealed");
});
/* highlight the matching journey chip red while a media is playing */
function pfIsPlaying(m) {
  const v = m.querySelector("video");
  return v ? !v.paused : m.classList.contains("is-playing");
}
function pfSyncStep(mediaEl) {
  const slide = mediaEl.closest(".slide");
  if (!slide) return;
  const step = mediaEl.dataset.step;
  if (step) {
    // chip + shared connector: active if any media of this step is playing
    const anyPlaying = [...slide.querySelectorAll('.pf-vid[data-step="' + step + '"], .pf-anim[data-step="' + step + '"], .pf-static[data-step="' + step + '"]')].some(pfIsPlaying);
    const chip = slide.querySelector('.pf-chip[data-step="' + step + '"]');
    if (chip) chip.classList.toggle("is-active", anyPlaying);
    const conn = slide.querySelector('.pf-conn[data-step="' + step + '"]');
    if (conn) conn.classList.toggle("is-active", anyPlaying);
  }
  const branch = mediaEl.dataset.branch;
  if (branch) {
    // this media's own branch line: active only when THIS media is playing
    const bconn = slide.querySelector('.pf-conn[data-step="' + branch + '"]');
    if (bconn) bconn.classList.toggle("is-active", pfIsPlaying(mediaEl));
  }
}
/* click a play-on-click video → play / pause */
document.addEventListener("click", (e) => {
  const vt = e.target.closest(".js-video-toggle");
  if (!vt || vt.closest(".nav-rail")) return;
  const v = vt.querySelector("video");
  if (!v) return;
  if (v.paused) { v.play(); vt.classList.add("is-playing"); }
  else { v.pause(); vt.classList.remove("is-playing"); }
  pfSyncStep(vt);
});
/* click an auto-cycling image set → play / pause the loop */
document.addEventListener("click", (e) => {
  const at = e.target.closest(".js-anim-toggle");
  if (!at || at.closest(".nav-rail")) return;
  at.classList.toggle("is-playing");
  pfSyncStep(at);
});
/* click a static image column → toggle its journey step highlight */
document.addEventListener("click", (e) => {
  const st = e.target.closest(".js-static-toggle");
  if (!st || st.closest(".nav-rail")) return;
  st.classList.toggle("is-playing");
  pfSyncStep(st);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const row = e.target.closest && e.target.closest(".exp-row");
  if (!row || row.closest(".nav-rail")) return;
  e.preventDefault();
  selectExpRow(row);
});

/* ---------- TOAST ---------- */
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("is-show"), 2600);
}

/* ---------- PPTX EXPORT (generic, layout-aware) ---------- */
const imgCache = {};
async function toDataURL(url) {
  if (imgCache[url]) return imgCache[url];
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    const data = await new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
    imgCache[url] = data;
    return data;
  } catch (e) { return null; }
}
const strip = (t) => esc(t).replace(/<[^>]+>/g, "");

async function exportPptx() {
  if (typeof PptxGenJS === "undefined") { toast("Export library didn't load, check your connection."); return; }
  toast("Building .pptx…");
  const p = new PptxGenJS();
  p.defineLayout({ name: "W", width: 13.333, height: 7.5 });
  p.layout = "W";
  const BG = "FAFAF8", TXT = "0A0A0A", TXT2 = "5C5A57", FONT = "General Sans";

  async function placeholder(sl, x, y, w, h) {
    if (USE_PLACEHOLDERS) {
      sl.addShape(p.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06, fill: { color: "EFEDE9" }, line: { color: "E4E2DE", width: 1 } });
      sl.addText("Image placeholder", { x, y, w, h, align: "center", valign: "middle", fontFace: FONT, fontSize: 12, color: "908884" });
    } else {
      const d = await toDataURL(x._src);
      if (d) sl.addImage({ data: d, x, y, w, h, sizing: { type: "contain", w, h } });
    }
  }

  for (let i = 0; i < deck.slides.length; i++) {
    const s = deck.slides[i];
    const sl = p.addSlide();
    sl.background = { color: BG };

    if (s.layout === "metric") {
      sl.addText(strip(s.num), { x: 0.7, y: 1.9, w: 11.9, h: 1.6, fontFace: FONT, fontSize: 96, color: TXT });
      sl.addText(strip(s.label), { x: 0.75, y: 3.55, w: 11, h: 0.6, fontFace: FONT, fontSize: 22, color: TXT });
      let y = 4.35;
      if (s.support) { sl.addText(strip(s.support), { x: 0.75, y, w: 11.5, h: 0.9, fontFace: FONT, fontSize: 14, color: TXT2, lineSpacingMultiple: 1.2 }); y += 1.0; }
      if (s.list) { sl.addText(s.list.map(t => ({ text: strip(t), options: { bullet: { code: "2022" }, breakLine: true } })), { x: 0.8, y, w: 11.5, h: 1.4, fontFace: FONT, fontSize: 14, color: TXT2, lineSpacingMultiple: 1.25 }); }
      if (s.placeholder) sl.addText(strip(s.placeholder), { x: 0.75, y: 6.7, w: 8, h: 0.4, fontFace: FONT, fontSize: 12, italic: true, color: "908884" });
    } else if (s.layout === "statement") {
      sl.addText(strip(s.q), { x: 0.7, y: 1.9, w: 10.5, h: 2.6, fontFace: FONT, fontSize: 34, color: TXT, valign: "top", lineSpacingMultiple: 1.12 });
      if (s.sub) sl.addText(strip(s.sub), { x: 0.75, y: 4.6, w: 10, h: 0.8, fontFace: FONT, fontSize: 16, color: TXT2 });
      if (s.foot) sl.addText(strip(s.foot), { x: 0.75, y: 5.4, w: 11, h: 0.8, fontFace: FONT, fontSize: 15, color: TXT2 });
    } else {
      const title = s.h || strip(s.q) || "";
      let titleY = 0.6;
      if (s.tag) { sl.addText(s.tag, { x: 0.7, y: 0.5, w: 4, h: 0.35, fontFace: FONT, fontSize: 12, color: TXT2 }); titleY = 0.95; }
      sl.addText(title, { x: 0.7, y: titleY, w: s.img && (s.layout === "hero" || s.layout === "split") ? 6.4 : 12, h: 1.3, fontFace: FONT, fontSize: s.layout === "hero" ? 30 : 28, color: TXT, valign: "top", lineSpacingMultiple: 1.03 });

      // gather body lines
      const lines = [];
      if (s.body) lines.push({ text: strip(s.body) });
      if (s.text) lines.push({ text: strip(s.text) });
      if (s.from) lines.push({ text: strip(s.from), options: { color: "8A8884" } });
      if (s.to) lines.push({ text: "→ " + strip(s.to), options: { bold: true } });
      (s.meta || []).forEach(m => lines.push({ text: strip(m.label) + ":   " + strip(m.value) }));
      if (s.lead) lines.push({ text: strip(s.lead) });
      if (s.sub) lines.push({ text: strip(s.sub) });
      (s.list || []).forEach(t => lines.push({ text: strip(t), options: { bullet: { code: "2022" } } }));
      (s.items || []).forEach(t => lines.push({ text: strip(t), options: { bullet: { code: "2022" } } }));
      (s.chips || []).forEach(t => lines.push({ text: strip(t), options: { bullet: { code: "2022" } } }));
      (s.nodes || []).forEach((t, k) => lines.push({ text: (k ? "↓ " : "") + strip(t) }));
      (s.cols || []).forEach(c => {
        const heading = (c.n ? c.n + "  " : "") + strip(c.t || "") + (c.tag ? strip(c.tag) : "");
        if (heading.trim()) lines.push({ text: heading, options: { bold: true } });
        if (c.title) lines.push({ text: strip(c.title) });
        if (c.desc) lines.push({ text: strip(c.desc) });
        (c.list || []).forEach(t => lines.push({ text: strip(t), options: { bullet: { code: "2022" } } }));
      });
      (s.cards || []).forEach(c => {
        lines.push({ text: strip(c.step) + (c.title ? ": " + strip(c.title) : ""), options: { bold: true } });
        if (c.text) lines.push({ text: strip(c.text) });
      });
      lines.forEach((l, k) => { l.options = Object.assign({ breakLine: true, paraSpaceAfter: 6 }, l.options || {}); });

      const textW = s.img && (s.layout === "hero" || s.layout === "split") ? 6.4 : 11.9;
      if (lines.length) sl.addText(lines, { x: 0.7, y: 2.0, w: textW, h: 4.4, fontFace: FONT, fontSize: 15, color: TXT2, valign: "top", lineSpacingMultiple: 1.2 });
      if (s.foot) sl.addText(strip(s.foot), { x: 0.7, y: 6.5, w: 11.9, h: 0.6, fontFace: FONT, fontSize: 15, color: TXT, bold: true });

      if (s.img && (s.layout === "hero" || s.layout === "split" || s.layout === "figure" || s.layout === "matrix")) {
        await placeholder(sl, 7.4, s.layout === "figure" ? 3.0 : 1.9, 5.5, s.layout === "figure" ? 4.0 : 4.6);
      }
    }
    const notes = getNotes(i);
    if (notes) sl.addNotes(notes);
  }

  const fname = deck.id === "core" ? "Block-Builder-Redesign.pptx" : deck.id + "-presentation.pptx";
  await p.writeFile({ fileName: fname });
  toast("Exported " + fname);
}

/* ---------- INIT ---------- */
function initAudience() {
  document.body.classList.add("is-audience");
  startEl.style.display = "none";
  editorEl.classList.remove("is-active");
  presentMode = "plain";
  presentEl.classList.add("is-active");
  presentEl.classList.remove("present--notes");
  if (bc) bc.postMessage({ type: "hello" });
}

if (IS_AUDIENCE) {
  initAudience();
} else {
  renderStart();
  // restore the last-open deck + slide so a refresh stays put
  let lastDeck = null, lastSlide = 0;
  try {
    lastDeck = localStorage.getItem("ksp_last_deck");
    lastSlide = parseInt(localStorage.getItem("ksp_last_slide"), 10) || 0;
  } catch (e) {}
  if (lastDeck === "blocky") { lastDeck = "core"; lastSlide = 0; } // decks were combined
  if (lastDeck && DECKS[lastDeck]) openDeck(lastDeck, lastSlide);
}
