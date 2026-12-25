export const SITE_URL = "https://trainer.grindsafe.app";
export const SITE_NAME = "GrindSafe";
export const OG_IMAGE = `${SITE_URL}/readme-banner.jpg`;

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
    sections: [
      {
        id: "features",
        title: "Everything you need to build and drill preflop ranges",
        paragraphs: [
          "Whether you are learning your first opening ranges at micro stakes or refining complex tournament and high-stakes strategies, GrindSafe gives you the core tools without locking features behind a paywall. Every page runs directly in your browser and saves your work locally, so you can start studying within seconds.",
        ],
        bullets: [
          "Interactive 13×13 preflop range chart builder with customizable actions and colors",
          "Randomized range drills with immediate answer feedback and session accuracy",
          "Multi-street line builder and line drills for practicing full hand scenarios",
          "Session grids and history so you can see which drills need more work",
          "Folders for organizing ranges, drills, and line trees",
          "One-click JSON export and import for backups or sharing with friends",
          "Light and dark themes with a distraction-free, responsive layout",
        ],
      },
      {
        id: "range-charts",
        title: "Build custom range charts in minutes",
        paragraphs: [
          "The Charts page gives you a full 13×13 hand matrix covering every starting hand from pocket aces to 72 offsuit. Select an action chip, click or drag across cells to assign hands, and watch the percentages update instantly. You can rename actions, change their colors, add new actions such as mixed strategies, and clear the board whenever you want to start fresh.",
          "Ranges are stored in folders and can be duplicated, renamed, or exported. That makes it easy to keep separate charts for different positions, stack depths, or tournament formats. Because the builder is visual and immediate, you spend your time thinking about ranges instead of fighting a spreadsheet.",
        ],
      },
      {
        id: "range-drills",
        title: "Train with range drills that reinforce recall",
        paragraphs: [
          "Once your ranges are saved, create a drill and connect it to a range. GrindSafe presents hands one at a time and asks you to choose the correct action. After each answer you get immediate feedback, and your running accuracy is tracked for the session as well as across past sessions.",
          "Drills are intentionally simple so you can focus on recall. Run short sessions when you have a few minutes, repeat a drill until your accuracy is consistently high, and review the hands you miss. Over time the correct action for each hand becomes automatic.",
        ],
      },
      {
        id: "line-trainer",
        title: "Master multi-street play with the line trainer",
        paragraphs: [
          "Preflop ranges are only the beginning. The Lines page lets you build branching scenario trees for preflop, flop, turn, and river decisions. Add actions for the hero or villain, include bet sizes, and create alternative runout branches with optional weights to model different board cards.",
          "You can then create line drills tied to a tree and a hero position. GrindSafe walks you through the scenario step by step, including villain actions and board cards, so you can practice complete hand lines rather than isolated decisions. It is a practical way to study common spots and build a repeatable decision process.",
        ],
      },
      {
        id: "analytics",
        title: "Track accuracy and turn leaks into progress",
        paragraphs: [
          "Every completed session is saved with your total questions and correct answers, giving you an accuracy percentage for each drill. Recent session history and a visual chart make it easy to spot whether you are improving or plateauing.",
          "Use those numbers to guide your study time. If a drill stays below the accuracy you want, spend another session on it before moving on. GrindSafe does not pretend to solve poker for you; it gives you clear feedback so you can direct your own practice.",
        ],
      },
      {
        id: "privacy",
        title: "Private by design: your data stays in your browser",
        paragraphs: [
          "GrindSafe stores ranges, drills, line trees, folders, and session history in your browser's localStorage. Nothing is uploaded to a GrindSafe server, and no account is required. Your strategy notes remain on your device.",
          "Because local storage can be cleared when you change browsers or wipe site data, we strongly recommend exporting a JSON backup regularly. The Export and Import buttons in the toolbar let you move your study data between devices or share ranges with a study partner.",
        ],
      },
      {
        id: "community",
        title: "Free, open source, and built with the poker community",
        paragraphs: [
          "GrindSafe is open source under the MIT license. Players contribute range charts, drill setups, bug reports, design ideas, and code improvements. The project is guided by a simple mission: make accessible, high-quality preflop training available to everyone, regardless of bankroll.",
          "You can follow development, report issues, or contribute on GitHub, and join the Discord community to discuss strategy and suggest features. If you want to understand how the tool works or help improve it, the entire codebase is available to read and build locally.",
        ],
      },
      {
        id: "getting-started",
        title: "How to start training in four steps",
        paragraphs: [
          "New to GrindSafe? A simple first session takes only a few minutes and gives you a repeatable study loop.",
        ],
        bullets: [
          "Open Charts and build a basic range such as a button open or big blind defend chart.",
          "Go to Trainer, create a new range drill, and link it to the chart you just built.",
          "Run a short session, read the feedback for every hand, and note the actions you keep missing.",
          "Return to Charts to adjust or add detail, then repeat the drill until your accuracy is consistent.",
        ],
      },
    ],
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
    routePath: "/features/charts/",
    canonical: `${SITE_URL}/features/charts/`,
    navLabel: "Range Charts",
    title: "Poker Range Chart Guide: Build Preflop Ranges | GrindSafe",
    description:
      "Learn how to build accurate preflop poker range charts. Understand the 13×13 hand matrix, assign actions and colors, and turn charts into drills.",
    h1: "How to Build Preflop Poker Range Charts",
    intro:
      "The GrindSafe Charts page is an interactive preflop range builder built around the standard 13×13 starting-hand matrix. Assign actions to each hand, customize labels and colors, organize charts into folders, and export your ranges when you are ready to drill or share them. It is designed to make building accurate charts fast and visual, with no spreadsheet templates required.",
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
    sections: [
      {
        id: "what-is",
        title: "What is a preflop range chart?",
        paragraphs: [
          "A preflop range chart maps every possible starting hand to an action. The 13×13 matrix lists pairs along the diagonal, suited hands above the diagonal, and offsuit hands below it. Each cell represents all combinations of that hand, so a chart gives you a complete picture of which hands belong in a raise, call, fold, or mixed strategy for a given spot.",
          "Building ranges by hand forces you to think about hand strength, blockers, position, and how actions interact. A visual matrix makes patterns easier to recognize: you can quickly see how often a range contains suited connectors, which broadway hands are included, and where a mixed frequency falls. That visual familiarity transfers directly to faster decisions at the table.",
        ],
      },
      {
        id: "matrix",
        title: "How the interactive matrix works",
        paragraphs: [
          "To paint hands, choose an action chip above the grid and click a cell. Clicking again clears that hand, and dragging across multiple cells lets you assign a group of hands quickly. The selected action is highlighted so you always know what you are painting. You can add new actions with the Add Action button, rename any action by editing its label, and delete actions you do not need.",
          "The action menu also lets you move actions and choose from color presets. Clear changes the entire grid back to empty without touching your actions, while Save stores the current range with its name and grid. A live counter shows how many hands are assigned and what percentage of all 169 hand types they represent, alongside a breakdown for each action.",
        ],
      },
      {
        id: "organizing",
        title: "Organize ranges with folders",
        paragraphs: [
          "Charts can be grouped into folders so your study library stays tidy. Create folders for positions such as UTG, CO, BTN, SB, and BB, or organize by format, stack depth, or tournament stage. Folders and ranges can be renamed, moved, and deleted from the sidebar, and ranges can be duplicated when you want to create a variation without starting from scratch.",
          "A clear naming convention makes drilling easier later. For example, include the position, action, and stack depth in the range name. When you create a drill, you select from these saved range names, so descriptive labels save time and reduce mistakes.",
        ],
      },
      {
        id: "example",
        title: "Example: building a button opening range",
        paragraphs: [
          "Suppose you want to build a button opening range. Start a new range and name it Button Open 100bb. Select your Raise action and paint the hands you want to open: most pairs, most suited aces, suited broadways, strong offsuit broadways, and a selection of suited connectors and gappers. Leave marginal hands empty or assign a Fold or Mixed action if that helps your study process.",
          "Watch the range percentage as you paint and compare it with your target frequency. If the range is too wide or too tight, adjust specific hand classes rather than guessing cell by cell. Save the chart, then head to the Trainer page to turn it into a drill and test whether you can recall every hand in the range consistently.",
        ],
      },
      {
        id: "export",
        title: "Export, import, and share charts",
        paragraphs: [
          "The Export button downloads a JSON file containing your saved data, and Import loads a JSON file back into the app. This is how you back up your charts, move them between browsers, or share a range set with a study partner. Export regularly, especially before clearing browser data or changing devices.",
          "Because ranges are stored locally in your browser, no GrindSafe account or cloud sync is involved. That keeps your study material private and the app fast. It also means backups are your responsibility, so a simple habit of exporting after a productive chart-building session goes a long way.",
        ],
      },
      {
        id: "tips",
        title: "Tips for accurate and useful range charts",
        paragraphs: [
          "Good charts are clear enough to drill and flexible enough to update as your understanding grows. Start with a small number of actions, keep labels meaningful, and use mixed actions only when you genuinely want to practice a frequency split. If a chart becomes cluttered, duplicate it and create a simpler study version.",
        ],
        bullets: [
          "Use consistent action labels across all charts, such as Fold, Call, Raise, and All-in",
          "Name ranges with position, situation, and stack depth so drills are easy to find",
          "Check the range percentage against your intended frequency before saving",
          "Keep a separate copy for experiments and preserve a clean version for drilling",
          "Export backups after major edits and before switching devices",
        ],
      },
      {
        id: "mistakes",
        title: "Common range-building mistakes to avoid",
        paragraphs: [
          "One common mistake is painting a range once and never revisiting it. Ranges should evolve as you study and review hands. Another is using too many overlapping actions without a clear plan, which makes a chart hard to recall during drills. Keep the action set focused on decisions you actually need to practice.",
          "It is also easy to focus only on strong hands and neglect marginal hands that appear often in real play. The matrix helps because empty cells are obvious. Before saving, scan the whole grid and ask whether your choices tell a coherent story about the spot you are modeling.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the range chart builder free?",
        a: "Yes. The Charts page is completely free and supports unlimited ranges and folders. There is no account, subscription, or usage cap.",
      },
      {
        q: "What does the 13×13 matrix represent?",
        a: "The matrix covers every starting hand: pairs on the diagonal, suited hands above it, and offsuit hands below it. Each cell represents all combinations of that starting hand.",
      },
      {
        q: "Can I create custom actions and colors?",
        a: "Yes. Add actions, rename labels, choose color presets, reorder actions, and remove actions you do not need. The selected action is used when you paint cells.",
      },
      {
        q: "Where are my charts saved?",
        a: "Charts are saved in your browser's localStorage. They remain on your device and are not uploaded to a server. Use Export to keep a JSON backup.",
      },
      {
        q: "How do I use a chart in training?",
        a: "Save the range, open the Trainer page, create a new drill, and select the saved range. The drill will present hands from that range for you to answer.",
      },
      {
        q: "Can I share my charts with another player?",
        a: "Yes. Export your data to a JSON file and send it to the other player. They can import it into GrindSafe and use your ranges in their own drills.",
      },
      {
        q: "Can I duplicate a range?",
        a: "Yes. Use the duplicate option on a saved range to create a copy, then rename it and edit the grid for a new position, stack depth, or strategy variation.",
      },
      {
        q: "Does the builder work on mobile?",
        a: "Yes. The matrix and action controls are responsive, and on smaller screens the range list is available through a drawer so you can build charts on a phone or tablet.",
      },
    ],
  },

  featureLines: {
    routePath: "/features/lines/",
    canonical: `${SITE_URL}/features/lines/`,
    navLabel: "Line Trainer",
    title: "Poker Line Trainer Guide & Multi-Street Drills | GrindSafe",
    description:
      "Learn how to build and drill multi-street poker lines. Create scenario trees, configure actions, bet sizes, and runouts, then practice each line.",
    h1: "How to Build and Drill Multi-Street Poker Lines",
    intro:
      "The Lines page lets you map complete poker hands as branching scenario trees and turn them into interactive line drills. Build preflop, flop, turn, and river branches, define hero and villain actions, add bet sizes, and include alternative runout cards. It is a visual way to study how a hand develops across streets instead of treating each decision in isolation.",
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
    sections: [
      {
        id: "what-is",
        title: "What is line training?",
        paragraphs: [
          "Line training practices sequences of decisions. A preflop range drill tests one choice for one starting hand, while a line drill walks through a full scenario: who acts, what action they take, which board cards appear, and what choices follow on later streets. This helps you connect preflop assumptions to postflop plans and practice the decision tree you actually face at the table.",
          "Because poker hands branch quickly, a visual tree is easier to reason about than a long text outline. You can see where hero decisions occur, where villain responds, and how different runouts change the path. Building the tree yourself also forces you to clarify assumptions about bet sizes, actions, and board texture.",
        ],
      },
      {
        id: "building",
        title: "Building a scenario tree",
        paragraphs: [
          "Start by creating a new line tree and naming the scenario. The tree begins with a root node representing the hand setup. Add action nodes to describe what happens, choosing the actor (hero, villain, or none) and the action type such as check, bet, raise, call, fold, or all-in. For betting actions you can include a bet size so the drill displays the current size context.",
          "Street nodes and street groups let you organize decisions by preflop, flop, turn, and river. You can add board cards to flop nodes so the runout is visible during drills, and branch into multiple street children when you want to model different runout alternatives. Connect nodes so the tree flows from root through preflop and into later streets, then save the tree.",
        ],
      },
      {
        id: "runouts",
        title: "Modeling runouts and weighted branches",
        paragraphs: [
          "Real hands do not follow a single path. The line builder supports branching runouts so one scenario can represent several possible board cards. When a street node has multiple street children, the line drill selects between them, and you can assign weights to control how often each branch appears.",
          "This is useful for studying spots where a turn card changes the plan, such as a blank versus a flush-completing card. Keep branches focused and name them clearly so the drill remains understandable. If a tree becomes too complex, split it into several smaller scenarios that each isolate one decision point.",
        ],
      },
      {
        id: "drills",
        title: "Creating and running line drills",
        paragraphs: [
          "After saving a line tree, create a line drill and choose the hero position. The drill references the tree and presents the sequence step by step. When it is the hero's turn, you choose the action; when villain acts, the drill displays the action and continues along the path. Board cards from the tree appear on the poker table as the hand progresses.",
          "Line drills record session accuracy just like range drills. You can see correct and total answers for the current session and review past line drill sessions. Use the results to identify which branches are confusing, then return to the tree to simplify the line or add clearer bet-size information.",
        ],
      },
      {
        id: "export",
        title: "Saving, exporting, and sharing line trees",
        paragraphs: [
          "Line trees and line drills are stored in your browser's localStorage along with your ranges and folders. They can be organized into folders, renamed, moved, and deleted from the sidebar. The global Export and Import buttons include your line data in the JSON backup so you can transfer it to another browser or share it with a study partner.",
          "Because all data is local, remember to export backups before clearing browser storage or switching devices. A shared line tree is a useful discussion tool: two players can import the same scenario, run the drill separately, and compare where their decision process differs.",
        ],
      },
      {
        id: "study",
        title: "Study workflows for multi-street practice",
        paragraphs: [
          "Line drills work best when combined with range drills. Use range drills to make preflop actions automatic, then use line drills to practice how those ranges continue on specific boards. Start with one street after preflop, then add turn and river branches only when the earlier decisions are comfortable.",
        ],
        bullets: [
          "Begin with a single common line, such as button open versus big blind call",
          "Add one flop decision and practice it until the actions feel natural",
          "Introduce alternate runouts as separate branches with clear labels",
          "Keep bet sizes consistent so you can recognize similar spots quickly",
          "Review missed steps in the tree and simplify before adding complexity",
        ],
      },
      {
        id: "mistakes",
        title: "Avoiding overcomplicated trees",
        paragraphs: [
          "A scenario tree can grow very quickly if you try to model every possible response. Focus on the decisions you want to train. If a branch is rarely relevant or makes the drill confusing, remove it or move it to a separate tree. A small, accurate tree that you practice repeatedly is more useful than a huge tree you never finish.",
          "Also check that actions and actors match the flow of the hand. Hero and villain turns should alternate logically, street changes should appear in order, and bet sizes should be visible at the point they matter. Reading through the tree before saving helps catch structural mistakes early.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a poker line trainer?",
        a: "A line trainer lets you practice a complete hand scenario step by step, including preflop actions, board cards, villain decisions, and later-street choices, instead of drilling isolated starting hands.",
      },
      {
        q: "How do I build a line tree?",
        a: "Open the Lines page, create a new tree, and add action and street nodes. Set the actor, action type, and optional bet size, connect the nodes in order, and save the tree.",
      },
      {
        q: "Can I add multiple possible runouts?",
        a: "Yes. A street node can branch into multiple street children representing different board cards. You can also assign weights so some branches appear more often during drills.",
      },
      {
        q: "How do line drills work?",
        a: "Create a line drill, choose a saved line tree and hero position, then start training. The drill walks through the scenario, showing board cards and villain actions, and asks you to choose the hero action when it is your turn.",
      },
      {
        q: "Is the line trainer free?",
        a: "Yes. Line trees and line drills are free and unlimited, with no account or subscription required.",
      },
      {
        q: "Where is my line data stored?",
        a: "Line trees, line drills, folders, and session history are stored in your browser's localStorage. Nothing is uploaded to a server, so export backups regularly.",
      },
      {
        q: "Can I share line trees with a study partner?",
        a: "Yes. Use Export to download your data as a JSON file. Your partner can import it into GrindSafe and practice the same line trees and drills.",
      },
      {
        q: "Should I build one large tree or several small ones?",
        a: "Several focused trees are usually easier to study. Start with the decisions you want to train, keep branches clear, and split off complex spots into separate scenarios.",
      },
    ],
  },

  featureTrainer: {
    routePath: "/features/trainer/",
    canonical: `${SITE_URL}/features/trainer/`,
    navLabel: "Range Trainer",
    title: "Preflop Range Trainer Guide: Drills & Accuracy | GrindSafe",
    description:
      "Learn how to use the GrindSafe range trainer to drill preflop ranges, review session accuracy, and build faster, more reliable poker decisions.",
    h1: "How to Train Preflop Poker Ranges with Interactive Drills",
    intro:
      "The GrindSafe Trainer turns your saved range charts and line trees into practical study sessions. Create range drills to test preflop recall hand by hand, or create line drills to practice complete multi-street scenarios. Every session gives immediate feedback and tracks accuracy so you can focus on the spots that need the most work.",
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
    sections: [
      {
        id: "range-drills",
        title: "How range drills work",
        paragraphs: [
          "A range drill is linked to one of your saved range charts. When you start a session, the trainer presents a starting hand from that range and asks you to identify the correct action. Answer, and you immediately see whether you were right along with the correct action. Your session continues with new hands so you can build recall across the entire range.",
          "Drills are designed to feel like focused flash cards for poker hands. The goal is not to simulate every detail of a hand at once, but to make the basic preflop decision automatic. Once those actions come quickly and accurately, you can spend more attention on later streets and exploitative adjustments.",
        ],
      },
      {
        id: "line-drills",
        title: "Range drills vs. line drills",
        paragraphs: [
          "Range drills test one preflop decision for one starting hand. Line drills test a sequence of decisions across streets using a scenario tree from the Lines page. During a line drill, the trainer displays the current board, shows villain actions when they occur, and asks for the hero action when it is your turn.",
          "Use range drills to build a strong foundation and line drills to connect those ranges to postflop play. The Trainer page includes a mode switch between Ranges and Lines, and separate sidebar lists for range drills and line drills so you can keep both types of study organized in folders.",
        ],
      },
      {
        id: "sessions",
        title: "Track accuracy and review sessions",
        paragraphs: [
          "Each training session tracks how many questions you answered and how many were correct. The sidebar shows your active session accuracy as a percentage, along with correct and total counts. When you finish a session, the result is saved in your session history.",
          "Session history helps you see progress over time. Each drill can display an average accuracy based on completed sessions, and the trainer includes a visual chart of past performance. If a drill stays below the target accuracy you want, repeat it after reviewing the underlying chart or line tree.",
        ],
      },
      {
        id: "workflow",
        title: "A simple study workflow",
        paragraphs: [
          "The best study routine is one you can repeat consistently. GrindSafe is fast enough for short sessions, so you can fit practice into spare minutes while still tracking long-term progress. Keep sessions focused on a small number of drills and review mistakes while they are fresh.",
        ],
        bullets: [
          "Build or update a range chart for the spot you want to study",
          "Create a range drill linked to that chart and give it a descriptive name",
          "Run a session and pay attention to hands you answer incorrectly",
          "Review the chart to understand why those hands are grouped as they are",
          "Repeat the drill later and compare accuracy across sessions",
          "Move to line drills once preflop actions are comfortable",
        ],
      },
      {
        id: "privacy",
        title: "Privacy, storage, and backups",
        paragraphs: [
          "All drills, line drills, folders, and session history are stored in your browser's localStorage. There is no sign-up and no server-side profile. That means your study data stays on your device and the trainer remains available without an account.",
          "Because browser storage can be cleared, export your data regularly. The Export button downloads a JSON backup containing your ranges, drills, line trees, and related settings. You can restore it later with Import or move it to another browser. This also lets you share a complete study setup with a friend or training partner.",
        ],
      },
      {
        id: "tips",
        title: "Tips for more effective drilling",
        paragraphs: [
          "Accuracy matters more than volume. Answering hundreds of hands carelessly can reinforce mistakes, while a short focused session with review builds reliable recall. Slow down on hands you are unsure about, read the correct action carefully, and ask why the hand belongs in that part of the range.",
          "Use separate drills for different positions and situations so you do not blend contexts together. As your understanding improves, update the underlying chart and keep drilling. Over time, the same charts and drills become a personal record of how your strategy has developed.",
        ],
      },
      {
        id: "organizing",
        title: "Organizing drills and line drills",
        paragraphs: [
          "Both range drills and line drills can be placed in folders. Create folders for positions, formats, or topics such as Button Opens, Big Blind Defends, or Check-Raise Lines. Rename and move items from the sidebar so the list stays readable as your library grows.",
          "A clear structure saves time when you sit down to study. Instead of searching through a long list, open the folder that matches your session goal. You can also delete drills you no longer need; the underlying range chart or line tree remains available for future practice.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I create a range drill?",
        a: "Open the Trainer page in Ranges mode, press New, choose a saved range chart, give the drill a name, and save it. You can then select the drill and start training.",
      },
      {
        q: "How do I create a line drill?",
        a: "Save a scenario tree on the Lines page, then switch the Trainer page to Lines mode and create a new line drill. Choose the line tree and hero position, then start the drill.",
      },
      {
        q: "How is accuracy calculated?",
        a: "Accuracy is the number of correct answers divided by the total questions answered. The trainer shows current session accuracy and stores completed sessions so you can review averages over time.",
      },
      {
        q: "Can I pause and resume a session?",
        a: "Yes. Active sessions can be paused while you review a chart, then resumed from the sidebar. You can also end the session to save it to your history.",
      },
      {
        q: "Is the trainer free to use?",
        a: "Yes. The range trainer and line trainer are free with unlimited drills. There are no ads, subscriptions, or paid tiers.",
      },
      {
        q: "Is my training progress saved?",
        a: "Progress and session history are saved in your browser's localStorage. Clearing browser data can remove them, so export a JSON backup regularly.",
      },
      {
        q: "Can I practice offline?",
        a: "Once the page has loaded, training runs in your browser and does not require a network request for your saved data. Still, treat exported backups as your safety net for important study charts.",
      },
      {
        q: "How do I switch between range drills and line drills?",
        a: "Use the Ranges and Lines toggle at the top of the Trainer sidebar. Each mode has its own drill list while sharing the same session tracking interface.",
      },
    ],
  },

  features: {
    routePath: "/features/",
    canonical: `${SITE_URL}/features/`,
    navLabel: "Features",
    title: "GrindSafe Features: Range Charts, Drills & Line Trainer",
    description:
      "Explore GrindSafe's free poker training features: build preflop range charts, drill ranges with accuracy tracking, and practice multi-street lines.",
    h1: "Free Poker Training Features Built for Real Study",
    intro:
      "GrindSafe combines three connected study tools in one free browser workspace: a visual range chart builder, a randomized range trainer, and a multi-street line trainer. Each feature is designed to make a specific part of poker study faster and more practical, while sharing the same charts, line trees, and local data so your practice stays connected from preflop to river.",
    cta: {
      label: "Start Training Free",
      href: "/trainer/",
      description: "Open the trainer and begin a range or line drill.",
    },
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Features", href: "/features/" },
    ],
    featureLinks: [
      {
        label: "Range Charts",
        href: "/features/charts/",
        description: "Learn how to build and organize preflop range charts on the 13×13 hand matrix.",
      },
      {
        label: "Range Trainer",
        href: "/features/trainer/",
        description: "Learn how to drill saved ranges, review feedback, and track accuracy over time.",
      },
      {
        label: "Line Trainer",
        href: "/features/lines/",
        description: "Learn how to build multi-street scenario trees and practice complete poker lines.",
      },
    ],
    sections: [
      {
        id: "overview",
        title: "One workspace for every stage of preflop study",
        paragraphs: [
          "Most poker study routines jump between spreadsheets, hand matrices, and separate flashcard tools. GrindSafe brings the core steps together so you can define a strategy, test your recall, and practice how that strategy continues after the flop. Because all three features live in the same app, a chart you build in minutes can become a drill immediately, and a drill result can send you straight back to the chart to refine your understanding.",
          "The tools are intentionally focused. GrindSafe does not try to be a solver or a hand-history database. Instead, it gives you a clear, fast environment for learning the ranges and lines you have decided to study. That makes it useful for players who are new to preflop theory as well as experienced players who want a lightweight way to review and reinforce their own charts.",
        ],
      },
      {
        id: "range-charts",
        title: "Range charts: turn your strategy into a visual map",
        paragraphs: [
          "The Range Charts feature is a 13×13 hand matrix covering every starting hand. Choose an action, paint hands by clicking or dragging, and watch the range percentages update as you work. You can rename actions, choose color presets, add mixed-strategy actions, and organize saved ranges into folders by position, stack depth, or format.",
          "A visual chart makes patterns much easier to remember than a list of hand classes. You can see at a glance how suited hands, offsuit hands, pairs, and connectors fit into a range. The builder also gives you a clean way to store and export your work, so you can revisit charts later, create variations, or share them with a study partner.",
        ],
      },
      {
        id: "range-trainer",
        title: "Range drills: build fast, reliable recall",
        paragraphs: [
          "The Range Trainer connects directly to your saved charts. Create a drill, choose the range it should test, and start a session. GrindSafe presents one hand at a time and asks for the correct action. Each answer receives immediate feedback, and your running accuracy shows how well you are recalling the chart.",
          "Drilling turns passive reading into active practice. Instead of simply looking at a chart and assuming you know it, you repeatedly retrieve each decision from memory. Short sessions are easy to fit into a busy day, and stored session history lets you see whether a drill is improving or whether a particular range needs another review.",
        ],
      },
      {
        id: "line-trainer",
        title: "Line trainer: connect preflop decisions to later streets",
        paragraphs: [
          "The Line Trainer extends practice beyond one starting hand. Build a scenario tree with actions for the hero and villain across preflop, flop, turn, and river. Add bet sizes, include board cards, and branch into alternative runouts when you want to study how different cards change the plan.",
          "You can then create a line drill tied to that tree and practice the sequence step by step. GrindSafe shows the board and villain actions as the hand develops, prompting you when it is time for the hero decision. This helps you practice complete lines rather than isolated answers and reveals where your preflop assumptions meet postflop choices.",
        ],
      },
      {
        id: "feedback",
        title: "Feedback and session tracking that guide your study",
        paragraphs: [
          "Every session records total questions and correct answers, giving you an accuracy percentage for the active session and for past sessions. Drill lists show average accuracy so you can quickly spot which charts or lines deserve more attention. The trainer also stores a session history and visualizes progress over time.",
          "Good feedback answers a simple question: what should I study next? If a range drill is consistently strong, you can move on to a related position or add complexity. If a line drill is not sticking, return to the tree, simplify the branch, and practice again. GrindSafe gives you the signal without forcing a rigid curriculum.",
        ],
      },
      {
        id: "privacy",
        title: "Free, private, and open source",
        paragraphs: [
          "All three features are free and unlimited. There is no account to create, no subscription tier, and no feature locked behind a paywall. Your ranges, drills, line trees, folders, and session history are stored in your browser's localStorage, so your strategy notes remain private on your device.",
          "Because browser storage can be cleared, GrindSafe includes Export and Import. Download a JSON backup after an important study session and restore it later or move it to another browser. The project is open source under the MIT license, which means the poker community can inspect the code, suggest improvements, and help make the tools better for everyone.",
        ],
      },
      {
        id: "workflow",
        title: "How the features work together",
        paragraphs: [
          "The strongest way to use GrindSafe is as a loop between building, drilling, and reviewing. Each feature has a clear role in that loop, and the files you create in one tool are available to the others.",
        ],
        bullets: [
          "Use Range Charts to define the exact hands and actions for a spot",
          "Use Range Trainer to test whether you can recall that chart quickly",
          "Use Line Trainer to practice how the range continues across streets",
          "Review accuracy and session history to find weak spots",
          "Return to the chart or line tree to simplify and clarify difficult decisions",
          "Export a JSON backup to preserve your work or share it with a study partner",
        ],
      },
      {
        id: "get-started",
        title: "Start with one chart and one drill",
        paragraphs: [
          "You do not need a large library to benefit from the features. Begin with a single common spot such as a button open or a big blind defend. Build the chart, make a drill from it, and run one short session. When the basic actions feel comfortable, add another position or move to a simple line drill with one flop decision.",
          "The feature guides explain each tool in detail and walk through practical workflows. Open the relevant guide when you want to learn the feature, then use the CTA on that page to jump straight into the tool and start working.",
        ],
      },
    ],
    faqs: [
      {
        q: "What features does GrindSafe include?",
        a: "GrindSafe includes a visual preflop range chart builder, a randomized range trainer, and a multi-street line trainer. All three are free and work together in the same browser app.",
      },
      {
        q: "Are the three tools connected?",
        a: "Yes. Range drills are created from saved range charts, and line drills are created from saved line trees. They share the same local data and export file.",
      },
      {
        q: "Do I need to pay for any feature?",
        a: "No. Every feature is free with unlimited charts, drills, line trees, and drill sessions. There are no ads or subscription tiers.",
      },
      {
        q: "Which feature should I start with?",
        a: "Start with Range Charts to build one basic preflop range, then use Range Trainer to drill it. Add the Line Trainer when you want to practice how a hand continues across streets.",
      },
      {
        q: "Can I use the features on mobile?",
        a: "Yes. The app is responsive and includes mobile drawers for the chart builder, trainer, and line tools.",
      },
      {
        q: "Where is my data stored?",
        a: "Ranges, drills, line trees, folders, and session history are stored locally in your browser's localStorage. Export a JSON backup regularly if you want to protect your work.",
      },
      {
        q: "Is GrindSafe open source?",
        a: "Yes. GrindSafe is open source under the MIT license, with the source code available on GitHub for anyone to inspect and contribute to.",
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
