export const SITE_URL = "https://trainer.grindsafe.app";
export const SITE_NAME = "GrindSafe";
export const OG_IMAGE = `${SITE_URL}/readme-banner.jpg`;

export const featureOverviewLinks = [
  {
    label: "Range Charts",
    href: "/features/charts/",
    description:
      "Paint every starting hand on the 13×13 matrix and save organized, color-coded preflop ranges.",
    icon: "grid",
    toolLabel: "Open Charts",
    toolHref: "/charts/",
    tags: ["13×13 matrix", "Folders", "JSON export"],
  },
  {
    label: "Range Trainer",
    href: "/features/trainer/",
    description:
      "Turn saved charts and line trees into interactive drills with instant feedback and accuracy tracking.",
    icon: "target",
    toolLabel: "Open Trainer",
    toolHref: "/trainer/",
    tags: ["Instant feedback", "Accuracy tracking", "Session history"],
  },
  {
    label: "Line Trainer",
    href: "/features/lines/",
    description:
      "Build branching scenario trees and practice complete hands across every street.",
    icon: "branch",
    toolLabel: "Open Lines",
    toolHref: "/lines/",
    tags: ["Scenario trees", "Weighted runouts", "Line drills"],
  },
];

export const pages = {
  home: {
    routePath: "/",
    canonical: `${SITE_URL}/`,
    navLabel: "Home",
    title: "GrindSafe: Free Preflop Poker Range Trainer & Charts",
    description:
      "Practice preflop poker ranges for free with GrindSafe. Build range charts, run interactive range and line drills, and track accuracy — no sign-up.",
    h1: "Free Preflop Poker Range Trainer for Serious Players",
    intro:
      "GrindSafe is a free, open-source poker trainer built by poker players for poker players. Build your own preflop range charts, practice them with randomized range drills, and rehearse complete multi-street lines in one fast browser-based workspace. There is no sign-up, no subscription, and no limit on how many charts or drills you create.",
    homeLanding: true,
    builtBy: {
      prefix: "Built by",
      name: "Paulo Rasi",
      href: "https://linktr.ee/paulorasi",
      image:
        "https://pbs.twimg.com/profile_images/2136476381605253121/madet5-H_200x200.jpg",
    },
    trustPoints: ["Unlimited charts & drills", "No account needed", "Your data stays local"],
    featureOverview: {
      kicker: "Explore the tools",
      title: "Three focused tools, one study loop",
      subtitle:
        "Everything shares the same local data, so your ranges become drills and your line trees stay connected.",
      allLabel: "View full features overview",
      allHref: "/features/",
    },
    featureLinks: featureOverviewLinks,
    steps: {
      title: "Build a range, drill it, review the result",
      subtitle: "Three connected steps that turn study notes into reliable preflop decisions.",
      items: [
        {
          title: "Paint your ranges",
          description:
            "Open the chart builder, choose an action, and paint hands across the 13×13 matrix until the range matches your plan.",
        },
        {
          title: "Practice with drills",
          description:
            "Turn any saved chart into a randomized range drill, or use a line tree to practice complete hands step by step.",
        },
        {
          title: "Follow your accuracy",
          description:
            "Review instant feedback and session history to see which spots are improving and which deserve another pass.",
        },
      ],
    },
    workflow: {
      title: "Free, private, and built with the poker community",
      paragraph:
        "GrindSafe runs entirely in your browser with no sign-up and no subscription. Ranges, line trees, drills, and history live in local storage, and the project is open source under the MIT license. Export a JSON backup any time to move devices or share ranges with a training partner.",
      bullets: [
        "Unlimited range charts, drills, line trees, and sessions",
        "No ads, paywalls, or account requirement",
        "Local-first data with one-click JSON export and import",
        "Open-source code you can inspect, run, or contribute to",
        "Responsive layout with light and dark themes",
      ],
    },
    faqs: [
      {
        q: "Is GrindSafe really free?",
        a: "Yes. GrindSafe is free and open source, with unlimited range charts, drills, and line drills. There are no subscriptions, paywalls, ads, or usage limits.",
      },
      {
        q: "Do I need an account to use the trainer?",
        a: "No account or email address is required. Open the site and start building ranges and drills immediately. Your data is stored locally in your browser.",
      },
      {
        q: "Where is my poker study data stored?",
        a: "All ranges, drills, folders, line trees, and session history are saved in your browser's localStorage. Nothing is sent to a GrindSafe server, so export a backup regularly if you want to protect your work.",
      },
      {
        q: "How do I build a preflop range chart?",
        a: "Open the Charts page, select an action chip, and click or drag across the 13×13 hand matrix to assign hands. You can rename actions, change colors, add mixed actions, and save or export the range when finished.",
      },
      {
        q: "What is the difference between range drills and line drills?",
        a: "Range drills ask you to recall the correct action for a single preflop starting hand from a saved chart. Line drills walk through a multi-street scenario tree with villain actions, board cards, and branching runouts.",
      },
      {
        q: "Can I share my ranges with a friend?",
        a: "Yes. Use Export to download your study data as a JSON file, then send it to another GrindSafe user. They can load it with the Import button to study or drill the same ranges.",
      },
      {
        q: "Does GrindSafe work on mobile?",
        a: "Yes. The interface is responsive and includes mobile navigation drawers for the range builder, trainer, and line tools, so you can study on a phone, tablet, or desktop.",
      },
      {
        q: "Who created GrindSafe?",
        a: "GrindSafe is an open-source project created by poker players and maintained with help from community contributors. You can view the source, report issues, and contribute on GitHub.",
      },
    ],
  },

  community: {
    routePath: "/community/",
    canonical: `${SITE_URL}/community/`,
    navLabel: "Community",
    title: "GrindSafe Poker Community: Contributors, FAQ & Support",
    description:
      "Join the GrindSafe open-source poker community. Meet contributors, share range charts, get support, and help shape a free preflop trainer.",
    h1: "A Poker Training Community Built by Players",
    intro:
      "GrindSafe is more than a free preflop trainer. It is an open-source project shaped by poker players who want better study tools without expensive subscriptions. The community contributes range charts, drill configurations, bug reports, feature ideas, documentation, and code. Everyone is welcome to learn, ask questions, and help improve the tool.",
    sections: [
      {
        id: "mission",
        title: "Our mission: accessible poker training for everyone",
        paragraphs: [
          "Accurate preflop ranges are the foundation of a winning poker strategy. Too often, though, serious study tools are locked behind monthly fees that are hard to justify when you are grinding micro stakes or just learning the game. GrindSafe exists to remove that barrier. Whether you play cash games or tournaments, whether you are building your first chart or refining advanced lines, the core trainer is free and unlimited.",
          "Because the project is open source, the community can inspect how it works, suggest improvements, and build on top of it. That transparency keeps the focus on practical study features rather than paywalls. Our goal is simple: make high-quality preflop training available to every player who wants to improve.",
        ],
      },
      {
        id: "contributors",
        title: "Contributors and how to get involved",
        paragraphs: [
          "GrindSafe is maintained by volunteers and supported by players around the world. Contributors help in many ways: sharing tested range charts and drill setups, reporting bugs with clear reproduction steps, improving the interface, writing documentation, reviewing code, or suggesting new study workflows.",
          "You do not need to be an experienced developer to contribute. Clear feedback about what helps your study sessions and what feels confusing is valuable. If you do write code, the project repository on GitHub includes setup instructions using npm. Open an issue to discuss a bug or feature before starting a large change, then submit a pull request with a concise description of what changed and why.",
        ],
        bullets: [
          "Browse the source and open issues on github.com/grindsafes/preflop-trainer",
          "Report bugs with your browser, steps to reproduce, and expected behavior",
          "Share well-tested range charts and drill configurations with other players",
          "Improve documentation, onboarding copy, or accessibility",
          "Join the Discord server to discuss strategy and propose new features",
        ],
      },
      {
        id: "sharing",
        title: "Share ranges, drills, and study ideas",
        paragraphs: [
          "GrindSafe's export and import buttons make it easy to share study material. Export downloads a JSON file containing your ranges, drills, line trees, folders, and related data. Send that file to a study partner, post it in a group chat, or attach it to a community discussion so others can import it into their own browser.",
          "Sharing is especially useful for study groups and coaches. Everyone can work from the same charts and drills while keeping session history private on their own device. If you create a useful drill or a range set for a specific format, consider describing it in the community so other players can learn from your process.",
        ],
      },
      {
        id: "support",
        title: "Support and feedback channels",
        paragraphs: [
          "The fastest place to ask a question or chat with other players is the Discord community. Use it for help getting started, feedback on the interface, strategy discussion, and feature suggestions. For reproducible bugs or concrete development tasks, GitHub issues are the best place because they keep the details searchable and trackable.",
          "When reporting a problem, include what you were trying to do, what happened instead, and any steps needed to reproduce it. If a range or drill file triggers an issue, mention how it was created or exported. Specific reports help maintainers fix problems quickly and improve the experience for everyone.",
        ],
      },
      {
        id: "privacy",
        title: "Your data, your control",
        paragraphs: [
          "GrindSafe does not require an account and does not upload your ranges, drills, or session history to a server. Everything is stored in your browser's localStorage. That keeps your study notes private and makes the app fast, because it works entirely on your device after the page loads.",
          "Local storage has limits, though. If you clear browser data, switch devices, or use a private browsing window, your saved work may disappear. Make exporting a habit after productive sessions. Keep your JSON backups somewhere safe so you can restore your ranges and drills whenever you need them.",
        ],
      },
      {
        id: "study-groups",
        title: "Getting more from community study",
        paragraphs: [
          "A study group works best when everyone brings a specific question or drill. For example, one player can share a set of opening ranges, another can build a drill from them, and the group can compare which hands are consistently missed. The session accuracy in GrindSafe gives the group an easy way to measure improvement without turning study into a competition.",
          "Rotate topics so you cover different positions, stack depths, and streets. Preflop range drills are great for building fundamentals quickly, while line drills encourage discussion about assumptions, bet sizes, and runouts. Keep notes on disagreements and revisit them after checking the underlying strategy with people you trust.",
        ],
      },
      {
        id: "open-source",
        title: "Open-source freedom and long-term growth",
        paragraphs: [
          "The MIT license means the code is available for anyone to study, modify, and reuse. The community benefits from shared improvements, and the project can grow through many small contributions instead of relying on a single team. If a feature matters to your study routine, you can help make it happen or build it yourself.",
          "As the project grows, the priority remains the same: keep the trainer fast, private, and freely accessible. New ideas are evaluated on whether they genuinely help players study preflop ranges and multi-street lines more effectively. Thoughtful feedback keeps that direction clear.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is GrindSafe?",
        a: "GrindSafe is a free, open-source poker training tool. It lets you build custom ranges using an interactive hand matrix and then drill those ranges with quizzes to build strong recall.",
      },
      {
        q: "How do I create a range?",
        a: "Go to the Charts page. You will see a 13×13 hand matrix where each cell represents a starting hand. Click or drag cells to assign actions such as fold, call, or raise. You can customize action labels and colors and save ranges to folders in localStorage.",
      },
      {
        q: "How do drills work?",
        a: "In the Trainer page, create a drill and connect it to a saved range. The drill shows one starting hand at a time and you choose the correct action. You receive immediate feedback and can track accuracy over time.",
      },
      {
        q: "Can I export my data?",
        a: "Yes. Use the Export button in the toolbar to download your study data as a JSON file. You can import that file later or share it with other GrindSafe users.",
      },
      {
        q: "Is my data stored locally?",
        a: "Yes. All ranges, drills, folders, line trees, and session history stay in your browser's localStorage. Nothing is sent to a server. Clearing browser data will erase your progress, so export backups regularly.",
      },
      {
        q: "How do I share ranges with others?",
        a: "Export your data to a JSON file and send it to another GrindSafe user. They can use the Import button to load your ranges and drills into their own browser.",
      },
      {
        q: "Does the app support dark mode?",
        a: "Yes. Use the sun or moon button in the toolbar to switch between light and dark themes. Your preference is remembered across visits.",
      },
      {
        q: "Is this project open source?",
        a: "Yes. GrindSafe is open source under the MIT license. You can find the source code, report issues, and contribute on GitHub at github.com/grindsafes/preflop-trainer.",
      },
      {
        q: "Are there limits on charts or drills?",
        a: "No. You can create unlimited ranges, range drills, line trees, and line drills for free. There are no paywalls or subscription tiers.",
      },
      {
        q: "How can I contribute to the project?",
        a: "You can share tested range charts, report bugs with clear steps, suggest features, improve documentation, or contribute code through GitHub. Joining the Discord is a good way to discuss ideas with other players first.",
      },
    ],
  },

  featureCharts: {
    featureLanding: true,
    routePath: "/features/charts/",
    canonical: `${SITE_URL}/features/charts/`,
    navLabel: "Range Charts",
    eyebrow: "Free range chart builder",
    title: "Poker Range Chart Builder: 13×13 Preflop Matrix | GrindSafe",
    description:
      "Build preflop poker range charts on a 13×13 hand matrix. Paint hands, assign custom actions and colors, organize folders, and export for free.",
    h1: "Poker Range Chart Builder on a 13×13 Matrix",
    intro:
      "Turn your preflop strategy into a clear visual map. GrindSafe's free chart builder lets you paint hands on the 13×13 matrix, customize actions and colors, and save or export every range — no account required.",
    cardDescription:
      "Paint every starting hand on the 13×13 matrix and save color-coded preflop ranges.",
    cta: {
      label: "Open the Range Chart Builder",
      href: "/charts/",
      description: "Start building your own 13×13 preflop ranges for free.",
    },
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Features", href: "/features/" },
      { name: "Range Charts", href: "/features/charts/" },
    ],
    visual: {
      type: "charts",
      label: "Button Open · 100bb",
      caption: "Paint a hand, switch actions, and watch the range percentages update live.",
    },
    snapshot: {
      title: "See your entire range at a glance",
      paragraph:
        "The 13×13 matrix covers every starting hand: pairs on the diagonal, suited hands above it, and offsuit hands below. Pick an action, click or drag across cells, and watch the range percentage update as you build.",
      chips: ["13×13 hand matrix", "Live range %", "Color presets"],
    },
    steps: {
      title: "From empty grid to saved range in three steps",
      subtitle: "No spreadsheets or templates — choose a spot and start painting.",
      items: [
        {
          title: "Choose an action",
          description:
            "Select a chip such as Raise, Call, or Fold, or add and rename actions to match your strategy.",
        },
        {
          title: "Paint the matrix",
          description:
            "Click or drag across cells to assign hands. Click a painted cell again to clear it.",
        },
        {
          title: "Save and organize",
          description:
            "Name the range, drop it into a folder, and export a JSON backup whenever you like.",
        },
      ],
    },
    highlights: {
      title: "Built for fast, accurate range building",
      subtitle: "The controls you need to model a spot without fighting a spreadsheet.",
      items: [
        {
          icon: "palette",
          title: "Custom actions and colors",
          description:
            "Add, rename, reorder, or delete actions and choose color presets that match how you study each spot.",
        },
        {
          icon: "folder",
          title: "Folders for every spot",
          description:
            "Group charts by position, stack depth, or format so your range library stays easy to browse.",
        },
        {
          icon: "activity",
          title: "Live range percentages",
          description:
            "Watch each action's hand count and total frequency update with every cell you paint.",
        },
        {
          icon: "download",
          title: "Export, import, and share",
          description:
            "Back up all charts as JSON, move them between browsers, or send ranges to a study partner.",
        },
      ],
    },
    workflow: {
      title: "Build it, drill it, refine it",
      paragraph:
        "A chart becomes useful when you practice it. Save your range, create a drill on the Trainer page, and return to adjust any hands you keep missing. Charts and drills stay linked in the same browser workspace.",
      bullets: [
        "Start with one common spot, such as a button open at 100bb",
        "Scan the full grid before saving to check every hand class",
        "Keep action labels consistent across all of your charts",
        "Duplicate a chart to test a new position or stack depth",
        "Export a JSON backup after important edits",
      ],
    },
    faqs: [
      {
        q: "Is the range chart builder free?",
        a: "Yes. GrindSafe Charts is completely free with unlimited ranges and folders. No account, subscription, or usage limit.",
      },
      {
        q: "What does the 13×13 matrix represent?",
        a: "Every starting hand: pairs on the diagonal, suited hands above it, and offsuit hands below. Each cell covers all combinations of that hand.",
      },
      {
        q: "Can I create custom actions and colors?",
        a: "Yes. Add, rename, reorder, or delete actions, and choose from color presets to match how you think about each part of the range.",
      },
      {
        q: "Where are my charts saved?",
        a: "Charts are stored locally in your browser's localStorage. Nothing is uploaded, so export a JSON backup before clearing browser data or switching devices.",
      },
      {
        q: "How do I turn a chart into a drill?",
        a: "Save the range, open the Trainer page, create a new range drill, and select the chart. The trainer will quiz you on its hands one at a time.",
      },
      {
        q: "Can I share my charts with another player?",
        a: "Yes. Export your charts to a JSON file and send it to a study partner, who can import it into GrindSafe and drill the same ranges.",
      },
    ],
  },

  featureLines: {
    featureLanding: true,
    routePath: "/features/lines/",
    canonical: `${SITE_URL}/features/lines/`,
    navLabel: "Line Trainer",
    eyebrow: "Free line trainer",
    title: "Poker Line Trainer: Practice Multi-Street Lines | GrindSafe",
    description:
      "Build poker scenario trees and practice complete multi-street lines. Configure actions, bet sizes, board runouts, and hero decisions in a free trainer.",
    h1: "Practice Multi-Street Poker Lines Step by Step",
    intro:
      "Preflop ranges are the starting point, not the whole hand. GrindSafe's free line trainer lets you map complete scenarios as branching trees, then drill each decision on the flop, turn, and river with clear board context.",
    cardDescription:
      "Build branching scenario trees and practice complete hands across every street.",
    cta: {
      label: "Open the Line Trainer",
      href: "/lines/",
      description: "Build scenario trees and turn them into interactive line drills.",
    },
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Features", href: "/features/" },
      { name: "Line Trainer", href: "/features/lines/" },
    ],
    visual: {
      type: "lines",
      label: "Button vs Big Blind",
      caption: "Map actions, board cards, and runout branches in one connected view.",
    },
    snapshot: {
      title: "Map the whole hand, not one decision",
      paragraph:
        "Build a scenario tree with hero and villain actions, bet sizes, board cards, and alternate runouts. Then practice the sequence in a line drill that shows each street as it unfolds on the table.",
      chips: ["Scenario tree builder", "Weighted runouts", "Multi-street drills"],
    },
    steps: {
      title: "Build a line tree in three moves",
      subtitle: "Start with one common hand and branch only where it matters.",
      items: [
        {
          title: "Add actions and streets",
          description:
            "Set hero, villain, or no actor, choose actions like check, bet, raise, or call, and add bet sizes where needed.",
        },
        {
          title: "Add cards and branches",
          description:
            "Attach flop, turn, and river cards to street nodes, then split into weighted runouts when different cards change the plan.",
        },
        {
          title: "Save and drill it",
          description:
            "Name the tree, save it, and create a line drill from the Trainer page with your preferred hero position.",
        },
      ],
    },
    highlights: {
      title: "Everything a multi-street drill needs",
      subtitle: "Model the decisions that matter without turning every hand into a giant tree.",
      items: [
        {
          icon: "branch",
          title: "Visual scenario trees",
          description:
            "See every action, street, and branch as one connected flow instead of a long text outline.",
        },
        {
          icon: "shuffle",
          title: "Weighted runout branches",
          description:
            "Model multiple possible board cards and control how often each branch appears during drills.",
        },
        {
          icon: "layers",
          title: "Hero and villain context",
          description:
            "Track who acts, which actions were taken, and the current bet size as the hand progresses.",
        },
        {
          icon: "play",
          title: "Line drills in the Trainer",
          description:
            "Step through the scenario from preflop to river with board cards and prompts at every hero decision.",
        },
      ],
    },
    workflow: {
      title: "Keep trees focused, then build up",
      paragraph:
        "A small tree you practice often beats a huge one you never finish. Begin with a single common line, add one decision at a time, and split off complexity into separate scenarios. Line drills pair naturally with range drills for a complete preflop-to-river routine.",
      bullets: [
        "Start with a common line such as button open versus big blind call",
        "Add one flop decision before branching into turn and river",
        "Use clear branch names so runouts are easy to recognize",
        "Review missed steps and simplify the tree if it feels confusing",
        "Export a JSON backup to share trees with a study partner",
      ],
    },
    faqs: [
      {
        q: "What is a poker line trainer?",
        a: "It is a tool for practicing a complete hand sequence step by step, including preflop actions, board cards, villain decisions, and later-street choices.",
      },
      {
        q: "How do I build a scenario tree?",
        a: "Open the Lines page, create a new tree, add action and street nodes, set actors, actions, bet sizes, and board cards, then connect the branches and save.",
      },
      {
        q: "Can I include multiple runouts?",
        a: "Yes. A street node can have multiple street children for different board cards, with optional weights to control how often each branch appears.",
      },
      {
        q: "How do line drills work?",
        a: "Create a line drill on the Trainer page, pick a saved tree and hero position, then step through the scenario. The trainer prompts you whenever it is hero's turn.",
      },
      {
        q: "Is the line trainer free?",
        a: "Yes. Line trees, line drills, folders, and session tracking are free and unlimited, with no sign-up or subscription.",
      },
    ],
  },

  featureTrainer: {
    featureLanding: true,
    routePath: "/features/trainer/",
    canonical: `${SITE_URL}/features/trainer/`,
    navLabel: "Range Trainer",
    eyebrow: "Free range trainer",
    title: "Poker Range Trainer: Drill Preflop Ranges Free | GrindSafe",
    description:
      "Train your preflop ranges with interactive poker drills. Get instant feedback, track session accuracy, and build faster decisions — free, no sign-up.",
    h1: "Drill Preflop Poker Ranges with Instant Feedback",
    intro:
      "Reading a range chart is only the first step. GrindSafe's free trainer turns your saved ranges and line trees into active drills, giving instant feedback and tracking accuracy so you know exactly what to review next.",
    cardDescription:
      "Turn saved charts and line trees into interactive drills with instant feedback and accuracy tracking.",
    cta: {
      label: "Open the Range Trainer",
      href: "/trainer/",
      description: "Start a drill and track your accuracy as you study.",
    },
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Features", href: "/features/" },
      { name: "Range Trainer", href: "/features/trainer/" },
    ],
    visual: {
      type: "trainer",
      label: "Range Drill · BTN Open",
      caption: "Answer one hand at a time and get immediate feedback on every decision.",
    },
    snapshot: {
      title: "Turn charts into reliable recall",
      paragraph:
        "Choose a saved range or line tree, start a session, and answer one decision at a time. Every response gets immediate feedback, while your running accuracy shows whether the strategy is sticking.",
      chips: ["Range & line drills", "Instant feedback", "Accuracy history"],
    },
    steps: {
      title: "How a training session works",
      subtitle: "Short, focused reps that fit into any study break.",
      items: [
        {
          title: "Pick a saved challenge",
          description:
            "Create a range drill from a chart, or a line drill from a scenario tree, and give it a clear name.",
        },
        {
          title: "Answer one spot at a time",
          description:
            "Name the action for each hand, or step through a multi-street line as the board develops.",
        },
        {
          title: "Review and repeat",
          description:
            "See instant feedback, finish the session, and compare accuracy over time before running it again.",
        },
      ],
    },
    highlights: {
      title: "Built to make practice stick",
      subtitle: "Enough feedback to guide your next session without getting in the way.",
      items: [
        {
          icon: "target",
          title: "Interactive range drills",
          description:
            "Test every hand in a saved chart and see which part of the range you recall confidently.",
        },
        {
          icon: "route",
          title: "Multi-street line drills",
          description:
            "Practice full scenarios step by step with board cards, villain actions, and hero decisions.",
        },
        {
          icon: "activity",
          title: "Accuracy tracking",
          description:
            "Live session percentages and saved history show how your recall improves across attempts.",
        },
        {
          icon: "folder",
          title: "Folders and organization",
          description:
            "Keep range drills and line drills tidy by position, format, or study topic.",
        },
      ],
    },
    workflow: {
      title: "A simple build, drill, review loop",
      paragraph:
        "Use your misses to decide what to study next. If a hand keeps tripping you up, open the chart behind the drill, check the logic, and run another short session. When preflop actions feel automatic, add a line drill for the next street.",
      bullets: [
        "Start with a single position or opening spot",
        "Keep sessions short and focused on one drill",
        "Review the chart after a low-accuracy run",
        "Repeat the same drill to measure improvement",
        "Add line drills once preflop recall feels solid",
      ],
    },
    faqs: [
      {
        q: "Is the range trainer free?",
        a: "Yes. Range drills, line drills, folders, and session history are free with no account, ads, or subscription tiers.",
      },
      {
        q: "How do I create a range drill?",
        a: "Open the Trainer in Ranges mode, create a new drill, choose a saved range chart, name it, and press start.",
      },
      {
        q: "How do line drills differ from range drills?",
        a: "Range drills quiz one preflop decision per hand. Line drills walk through a full scenario across streets using a tree from the Lines page.",
      },
      {
        q: "How is accuracy calculated?",
        a: "Accuracy is correct answers divided by total questions. Each completed session is saved so you can review performance over time.",
      },
      {
        q: "Is my training progress saved?",
        a: "Drills and session history live in your browser's localStorage. Export a JSON backup regularly to protect your progress.",
      },
      {
        q: "Can I pause and resume a session?",
        a: "Yes. Pause an active session from the sidebar, review a chart if needed, then resume where you left off or end it to save it to your history.",
      },
      {
        q: "Does the trainer work offline?",
        a: "Once the page has loaded, drills run in your browser without sending saved data to a server. Keep exported JSON backups as your safety net.",
      },
    ],
  },

  features: {
    featureLanding: true,
    isFeatureHub: true,
    routePath: "/features/",
    canonical: `${SITE_URL}/features/`,
    navLabel: "Features",
    eyebrow: "Three connected tools",
    title: "GrindSafe Features: Free Poker Range Charts & Drills",
    description:
      "Explore GrindSafe's free poker features: a visual range chart builder, interactive range trainer, and multi-street line trainer. No account needed.",
    h1: "Poker Training Features Built for Real Study",
    intro:
      "GrindSafe brings your whole preflop study loop into one free browser workspace: map ranges on a visual chart, drill them for fast recall, and practice how those ranges continue across streets.",
    stats: [
      { value: "3", label: "connected tools" },
      { value: "169", label: "starting hands covered" },
      { value: "100%", label: "free and open source" },
    ],
    cta: {
      label: "Start Training Free",
      href: "/trainer/",
      description: "Open the trainer and begin a range or line drill.",
    },
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Features", href: "/features/" },
    ],
    featureLinks: featureOverviewLinks,
    steps: {
      title: "The build, drill, review loop",
      subtitle: "Each feature has a clear job, and they all share the same local data.",
      items: [
        {
          title: "Build your strategy",
          description:
            "Use Range Charts to define the exact hands and actions for a spot, then save it to a folder.",
        },
        {
          title: "Drill it for recall",
          description:
            "Create a range drill from that chart and test yourself hand by hand with instant feedback.",
        },
        {
          title: "Practice the full hand",
          description:
            "Move to Line Trainer when you want to drill multi-street decisions and alternate runouts.",
        },
      ],
    },
    workflow: {
      title: "Free, private, and built to connect",
      paragraph:
        "No account is required, and your ranges, drills, and trees stay in your browser's localStorage. Because every tool uses the same data, a chart you build in minutes becomes a drill immediately. Export everything as a JSON backup or inspect the open-source code on GitHub.",
      bullets: [
        "Unlimited charts, drills, line trees, and sessions",
        "No ads, subscriptions, or paywalled features",
        "Open source under the MIT license",
        "Export and import JSON backups whenever you need",
        "Responsive enough to use on desktop, tablet, or phone",
      ],
    },
    faqs: [
      {
        q: "What features does GrindSafe include?",
        a: "Three connected tools: a 13×13 range chart builder, an interactive range and line trainer, and a scenario-tree builder for multi-street line drills.",
      },
      {
        q: "Are the tools free to use?",
        a: "Yes. Every feature is free with unlimited charts, drills, trees, folders, and sessions. There are no ads or subscriptions.",
      },
      {
        q: "Do the features share data?",
        a: "Yes. Range drills use saved charts, line drills use saved line trees, and all data lives in the same local workspace and export file.",
      },
      {
        q: "Which feature should I start with?",
        a: "Start with Range Charts to build one basic preflop range, then drill it on the Trainer page. Add Line Trainer when you want to practice later streets.",
      },
      {
        q: "Where is my data stored?",
        a: "Everything is stored locally in your browser's localStorage. Export a JSON backup regularly if you want to protect your work or move it to another device.",
      },
      {
        q: "Can I use GrindSafe on mobile?",
        a: "Yes. The app is responsive and includes mobile drawers for the chart builder, trainer, and line tools, so you can study from a phone or tablet.",
      },
      {
        q: "Is GrindSafe open source?",
        a: "Yes. The project is open source under the MIT license, so you can inspect the code, report issues, or contribute improvements on GitHub.",
      },
    ],
  },

  charts: {
    routePath: "/charts/",
    canonical: `${SITE_URL}/charts/`,
    navLabel: "Charts",
    title: "Online Poker Range Chart Builder | GrindSafe Charts",
    description:
      "Open the free GrindSafe range chart builder. Paint preflop hands on the 13×13 matrix, customize actions, and save or export your charts.",
    h1: "Range Chart Builder",
    intro: "Build and customize preflop range charts on the interactive 13×13 hand matrix.",
    sections: [],
    faqs: [],
    guideLink: {
      label: "Read the range chart guide",
      to: "/features/charts/",
    },
  },

  lines: {
    routePath: "/lines/",
    canonical: `${SITE_URL}/lines/`,
    navLabel: "Lines",
    title: "Online Poker Line Trainer & Scenario Builder | GrindSafe",
    description:
      "Open the free GrindSafe line trainer. Build poker scenario trees, configure streets and actions, and practice multi-street lines.",
    h1: "Line Trainer",
    intro: "Build scenario trees and practice multi-street poker lines step by step.",
    sections: [],
    faqs: [],
    guideLink: {
      label: "Read the line trainer guide",
      to: "/features/lines/",
    },
  },

  trainer: {
    routePath: "/trainer/",
    canonical: `${SITE_URL}/trainer/`,
    navLabel: "Trainer",
    title: "Online Poker Range Drill Trainer | GrindSafe Trainer",
    description:
      "Open the free GrindSafe poker trainer. Practice preflop range drills, get immediate feedback, and track session accuracy.",
    h1: "Range Drill Trainer",
    intro: "Practice preflop ranges with randomized drills and live accuracy tracking.",
    sections: [],
    faqs: [],
    guideLink: {
      label: "Read the range trainer guide",
      to: "/features/trainer/",
    },
  },
};

export const pageList = [
  pages.home,
  pages.features,
  pages.featureCharts,
  pages.featureTrainer,
  pages.featureLines,
  pages.community,
  pages.charts,
  pages.lines,
  pages.trainer,
];

export const featureMenu = [
  pages.featureCharts,
  pages.featureTrainer,
  pages.featureLines,
];

export function buildStructuredData(page) {
  const graph = [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: pages.home.description,
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript and a modern web browser",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      license: "https://opensource.org/licenses/MIT",
      sameAs: [
        "https://github.com/grindsafes/preflop-trainer",
        "https://discord.com/invite/2WtGERkjY7",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: pages.home.description,
      inLanguage: "en",
    },
  ];

  if (page.faqs && page.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${page.canonical}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  if (page.breadcrumbs && page.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${page.canonical}#breadcrumbs`,
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.href}`,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
