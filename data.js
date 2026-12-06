/* Sample data only. Every card, tool entry and date offset below is fictional or generic.
   Dates are offsets in days from "now" so the due/overdue styling stays alive. */
window.DEMO = {
  columns: [
    ["daily", "Daily"],
    ["needs_you", "Needs you"],
    ["waiting", "Waiting on others"],
    ["on_it", "On it"],
    ["later", "Later"],
    ["done", "Done"]
  ],

  projects: [
    {
      id: "boards", name: "The boards", kind: "Product", status: "Working",
      tags: ["Web app", "Cloud functions", "CLI for bots"],
      blurb: "One board for everything Oren needs to do or know: six columns, cards owned by people or bots, due and reminder pings. Bots write to it through a small CLI and API; a done card needs proof or it lands in review. A second board with the same layout tracks a client's studio work. Both run live behind a password.",
      diagram: { label: "How a card moves", rows: [["Bot or Oren|adds a card", "Board API|checks rules", "Column|needs you / on it"], ["Proof link|required for done", "Review|if no proof", "Done|archived, never deleted"]] }
    },
    {
      id: "greenhouse", name: "Greenhouse (eco-resort)", kind: "Planning board", status: "Early research",
      tags: ["Board layout", "Research notes"],
      blurb: "A planning board for an eco-resort concept. It keeps competitor research, local events research and open decisions as cards in the same layout as the main board. The research notes are attached to cards so each decision has its sources next to it. Still in the research phase.",
      diagram: { label: "Research to decision", rows: [["Competitor|research", "Events|research", "Open|decisions"], ["Cards with|sources attached", "Oren|picks direction"]] }
    },
    {
      id: "qabot", name: "QA bot and its backend", kind: "Client tool", status: "Pilot",
      tags: ["Edge worker", "Search index", "Offline eval"],
      blurb: "A website question-answering bot for small businesses. It answers only from the client's published pages, says \"I don't know\" when the match is weak, and checks that every price, date and phone number in a draft appears in the cited source. The backend is a small edge worker with a database for logs. An offline eval set runs before each change.",
      diagram: { label: "One question, end to end", rows: [["Visitor|asks", "Search|client pages", "Draft|from sources only"], ["Claim check|numbers, dates", "Answer + link|or fallback", "Log|for review"]] }
    },
    {
      id: "studio", name: "Lighting-design studio client", kind: "Client work", status: "Staging, pre-launch",
      tags: ["WooCommerce", "Staging", "Deploy guard", "QC flow"],
      blurb: "A shop rebuild for a lighting-design studio, built on WooCommerce and tested on a staging copy before anything goes live. A small audit plugin records every agent change, a site-update agent edits content as drafts only, and a deploy guard blocks anything that has not passed review. Product photos and category names come from the client, so those cards wait on them.",
      diagram: { label: "Staging pipeline", rows: [["Change|on a branch", "Staging|WooCommerce copy", "Checkout test|scripted"], ["QC review|second model family", "Deploy guard|blocks if unreviewed", "Live check|after deploy"]] }
    },
    {
      id: "surf", name: "Surf school client", kind: "Client pilot", status: "Demo",
      tags: ["Shared inbox", "Chat widget", "Pilot proposal"],
      blurb: "A demo customer inbox for a surf school. Website chat, messenger and social messages land in one inbox, with the QA bot drafting answers for staff to approve. A 60-day free pilot was proposed with a deck and a one-page how-to. Status: demo built, waiting on the platform side for messenger access.",
      diagram: { label: "One inbox, three sources", rows: [["Website|chat", "Messenger", "Social DMs"], ["Shared inbox|one queue", "Bot draft|staff approves"]] }
    },
    {
      id: "dads42", name: "Dads42", kind: "Site and community", status: "Live",
      tags: ["Static hosting", "Email capture", "Content"],
      blurb: "A community site for dads, plus an \"extras\" repo that hosts small unrelated pages on subdomains. The site has an email capture, a welcome sequence and a content plan organised by topic clusters. Each extra page is its own hosting site, so one can be changed or removed without touching the rest. This demo board is one of them.",
      diagram: { label: "Site and extras", rows: [["dads42.com|community site", "Email capture|welcome sequence"], ["Extras repo|one folder per page", "Subdomain|one hosting site each"]] }
    },
    {
      id: "trip", name: "Trip and travel sites", kind: "Static pages", status: "Live",
      tags: ["Static", "Map tiles", "Unlisted"],
      blurb: "Static trip pages: a day-by-day plan and an island-hopping map with offline-friendly tiles. They are plain HTML on their own subdomains and marked unlisted for search engines. A maintainer bot keeps the map in step with the plan when bookings change.",
      diagram: { label: "Trip pages", rows: [["Day plan|HTML", "Map|tiles + markers"], ["Bookings change|plan updated", "Maintainer bot|rebuilds map"]] }
    },
    {
      id: "kids", name: "Kids learning tools", kind: "Apps", status: "In use",
      tags: ["PWA", "Offline-first", "Hebrew-first"],
      blurb: "Small learning apps for young kids: letters and numbers with tracing, a solar-system explorer, a drawing helper, and pattern and counting games. They are offline-first web apps in Hebrew with English where needed. A password-gated portal lists them in one place.",
      diagram: { label: "Portal", rows: [["Portal|password gate", "Letters and|numbers", "Solar|system"], ["Drawing|helper", "Pattern|game", "Counting|game"]] }
    },
    {
      id: "routines", name: "Routines and automations", kind: "Automation", status: "Working",
      tags: ["GitHub Actions", "Watchers", "Digests"],
      blurb: "Scheduled jobs that used to run on one machine now run on GitHub Actions, so they survive a laptop being off. They include site and uptime watchers, a weekly tech digest built from RSS with no AI calls, and a local-model job that summarises logs. A registry file lists every routine, its schedule and its owner.",
      diagram: { label: "Routine life cycle", rows: [["Registry|schedule + owner", "Scheduler|Actions or local", "Job|runs"], ["Alert or digest|one message", "Last-run check|on the tools log"]] }
    },
    {
      id: "pipeline", name: "Tools log and build pipeline", kind: "Process", status: "Working",
      tags: ["PR", "Cross-family QC", "Deploy guard"],
      blurb: "Every tool built is listed in a tools log with what it does, where it runs, who owns it and when it was last verified. Every build goes through the same pipeline: pull request, a review by a model from a different family than the builder, a deploy guard that refuses unreviewed changes, then a live check.",
      diagram: { label: "Build pipeline", rows: [["Pull request|from builder", "QC review|other model family", "Deploy guard|checks review"], ["Deploy", "Live verify|screenshot + check", "Tools log|updated"]] }
    },
    {
      id: "bots", name: "The bot team", kind: "System", status: "Working",
      tags: ["Coordinator", "Builder", "QC", "Topic bots"],
      blurb: "A small team of AI bots with fixed roles: a coordinator who takes Oren's requests, a builder who writes code, a QC bot who reviews it, and topic bots for areas like finance admin, home and kids. They share the board as their task list. Each bot has a trust level (ask first, act then report, act alone in its lane) that moves up only on a clean record.",
      diagram: { label: "Roles", rows: [["Oren", "Coordinator|routes work"], ["Builder|writes code", "QC|reviews", "Topic bots|home, kids, admin"]] }
    },
    {
      id: "cli", name: "CLI-first setup", kind: "System", status: "Working",
      tags: ["Claude CLI", "Cursor CLI", "Gemini CLI"],
      blurb: "The bots run through subscription command-line tools (Claude, Cursor, Gemini) instead of pay-per-call APIs. A routing table picks the tool by job: quality or high-effort coding goes to Claude with a stated reason, routine low-effort work goes to Cursor or Gemini. When one subscription hits its cap, the work falls back to another.",
      diagram: { label: "Model routing by job", rows: [["Job arrives|with a reason", "Router|rules table"], ["Claude CLI|quality, high effort", "Cursor CLI|routine work", "Gemini CLI|routine work"]] }
    },
    {
      id: "rules", name: "Rules as code", kind: "System", status: "Working",
      tags: ["Pre-send", "Pre-commit", "Python"],
      blurb: "The house rules are a script, not a document. A pre-send gate checks every bot message before it goes out, and a pre-commit check runs the same rules on code. Eighteen numbered rules cover things like secrets, who may edit what, and which model may be used for which job. Rule changes go through a pull request like any other change.",
      diagram: { label: "Two gates", rows: [["Bot message", "Pre-send gate|rules check", "Sent or blocked"], ["Commit", "Pre-commit check|same rules", "Pushed or blocked"]] }
    },
    {
      id: "home", name: "Home automation alerts", kind: "Automation", status: "Working",
      tags: ["Home Assistant", "Heartbeat", "Backups"],
      blurb: "Home Assistant rules for shade control, irrigation alerts and power or internet outages, with a heartbeat that pings an external monitor so a silent failure gets noticed. A listener forwards validated home events to the bot system. Backup scripts copy the configuration to cloud storage.",
      diagram: { label: "Alert path", rows: [["Home event", "Listener|validates", "Rule|decides"], ["Push to phone", "Heartbeat|external monitor"]] }
    },
    {
      id: "study", name: "Video study CLI", kind: "Tool", status: "Working",
      tags: ["CPU only", "Transcripts", "Screenshots"],
      blurb: "A local command-line tool that turns a video into study notes. It pulls captions or transcribes with a small speech model, grabs a screenshot at each scene change and writes one markdown file. Everything runs on the CPU of a normal computer.",
      diagram: { label: "Video to notes", rows: [["Video link", "Captions or|speech model", "Scene|screenshots"], ["Markdown notes|one file"]] }
    }
  ],

  cards: [
    { id: "c01", col: "daily", p: "routines", title: "Sample: read today's tech digest", estimate: "5m", machine: "Phone", dueIn: 0.2 },
    { id: "c02", col: "daily", p: "studio", title: "Sample: run the checkout test on staging", estimate: "15m", machine: "Any", dueIn: 0.3, context: "Sample context: place a test order with the test payment method and check the confirmation email arrives." },
    { id: "c03", col: "daily", p: "kids", title: "Sample: sketch two ideas for the letter game", estimate: "20m", machine: "Any", dueIn: 0.5 },

    { id: "c04", col: "needs_you", p: "qabot", title: "Sample: approve the fallback message wording", estimate: "5m", machine: "Phone", owner: "Builder bot", dueIn: -1, context: "Sample context: the bot shows this text when it cannot find an answer in the client's pages. Two options attached.", thread: [["Builder bot", "Sample: option B is shorter and points to the contact page."]] },
    { id: "c05", col: "needs_you", p: "greenhouse", title: "Sample: pick the direction for the resort concept", estimate: "30m", machine: "Mac", owner: "Coordinator", dueIn: 1, context: "Sample context: three options summarised from the research cards. Pick one or ask for another pass." },
    { id: "c06", col: "needs_you", p: "studio", title: "Sample: OK to ask the client about product category names?", estimate: "2m", machine: "Phone", owner: "Builder bot", dueIn: 2 },
    { id: "c07", col: "needs_you", p: "surf", title: "Sample: confirm the pilot day-one checklist", estimate: "10m", machine: "Any", owner: "Coordinator", dueIn: 3 },
    { id: "c08", col: "needs_you", p: "boards", title: "Sample: choose a colour for the review state", estimate: "2m", machine: "Phone", owner: "Builder bot", dueIn: 5 },

    { id: "c09", col: "waiting", p: "dads42", who: "Hosting support", title: "Sample: DNS record for the new subdomain", owner: "Builder bot", dueIn: 2, context: "Sample context: record requested, waiting for it to propagate." },
    { id: "c10", col: "waiting", p: "studio", who: "Studio client", title: "Sample: product photos for the lamp range", owner: "Coordinator", dueIn: 4 },
    { id: "c11", col: "waiting", p: "surf", who: "Social platform", title: "Sample: messenger access approval", owner: "Builder bot", dueIn: 7 },
    { id: "c12", col: "waiting", p: "kids", who: "Reviewer", title: "Sample: check the Hebrew prompts", owner: "Kids bot", dueIn: 6 },

    { id: "c13", col: "on_it", p: "studio", title: "Sample: wire up checkout test", owner: "Builder bot", machine: "Box", dueIn: 1, context: "Sample context: scripted order with a test card, assert the order status and the confirmation email." },
    { id: "c14", col: "on_it", p: "qabot", title: "Sample: add a claim check to answers", owner: "Builder bot", machine: "Box", context: "Sample context: drop any draft whose numbers or dates are not in the cited source." },
    { id: "c15", col: "on_it", p: "pipeline", title: "Sample: cross-family review of the guard change", owner: "QC bot", machine: "Box", dueIn: 0.5 },
    { id: "c16", col: "on_it", p: "routines", title: "Sample: move the uptime watcher to GitHub Actions", owner: "Ops bot", machine: "Box" },
    { id: "c17", col: "on_it", p: "trip", title: "Sample: rebuild map tiles after a plan change", owner: "Builder bot", machine: "Box" },
    { id: "c18", col: "on_it", p: "pipeline", title: "Sample: refresh last-verified dates in the tools log", owner: "Coordinator", machine: "Any" },

    { id: "c19", col: "later", p: "boards", title: "Sample: light theme for the board" },
    { id: "c20", col: "later", p: "kids", title: "Sample: level editor for the pattern game" },
    { id: "c21", col: "later", p: "routines", title: "Sample: rank digest items by keyword" },
    { id: "c22", col: "later", p: "rules", title: "Sample: shared glossary for the rule messages" },
    { id: "c23", col: "later", p: "greenhouse", title: "Sample: events calendar view" },
    { id: "c24", col: "later", p: "home", title: "Sample: shade rule that follows sunrise time" },
    { id: "c25", col: "later", p: "study", title: "Sample: export notes to the board as a card" },

    { id: "c26", col: "done", p: "pipeline", title: "Sample: deploy guard blocks unreviewed deploys", doneAgo: 1, proof: "CI run" },
    { id: "c27", col: "done", p: "rules", title: "Sample: pre-send check on every bot message", doneAgo: 2, proof: "Test output" },
    { id: "c28", col: "done", p: "cli", title: "Sample: model routing table by job", doneAgo: 3, proof: "Pull request" },
    { id: "c29", col: "done", p: "studio", title: "Sample: staging audit plugin, first version", doneAgo: 4, proof: "Screenshot" },
    { id: "c30", col: "done", p: "routines", title: "Sample: nightly job moved to GitHub Actions", doneAgo: 5, proof: "CI run" },
    { id: "c31", col: "done", p: "trip", title: "Sample: map page published", doneAgo: 6, proof: "Screenshot" },
    { id: "c32", col: "done", p: "bots", title: "Sample: trust levels L0 to L2 on the board", doneAgo: 8, proof: "Pull request" },
    { id: "c33", col: "done", p: "study", title: "Sample: first run of the video study tool", doneAgo: 9, proof: "Output file" },
    { id: "c34", col: "done", p: "dads42", title: "Sample: extras page on its own subdomain", doneAgo: 10, proof: "Live check" },
    { id: "c35", col: "done", p: "home", title: "Sample: outage alert with heartbeat ping", doneAgo: 12, proof: "Test alert" }
  ],

  tools: [
    ["Hosted board", "boards", "working", "Always on", 1],
    ["QA bot worker", "qabot", "partial", "On request", 2],
    ["Staging audit plugin", "studio", "partial", "On every agent change", 3],
    ["Site-update agent", "studio", "partial", "On request, drafts only", 3],
    ["Deploy guard", "pipeline", "working", "On every deploy", 1],
    ["Shared inbox demo", "surf", "partial", "Demo", 9],
    ["Kids portal", "kids", "partial", "Always on", 6],
    ["Tech digest", "routines", "working", "Weekly", 4],
    ["Uptime and site watchers", "routines", "working", "Every 15 minutes", 1],
    ["Local log summariser", "routines", "working", "Daily", 2],
    ["Old news digest", "routines", "disabled", "Replaced by the tech digest", 20],
    ["Pre-send gate", "rules", "working", "Every bot message", 1],
    ["Pre-commit rules check", "rules", "working", "Every commit", 1],
    ["Home event listener", "home", "working", "Always on", 5],
    ["Outage and heartbeat alerts", "home", "working", "On event, plus heartbeat", 5],
    ["Video study CLI", "study", "working", "On request", 8],
    ["Trip map maintainer", "trip", "working", "When the plan changes", 6]
  ],

  bots: [
    ["Coordinator", "Takes Oren's requests, splits them into cards, hands them out, reports back.", "Claude CLI", "quality"],
    ["Builder", "Writes code on a branch, opens a draft pull request, never merges its own work.", "Claude CLI", "effort_high / effort_medium"],
    ["QC", "Reviews the pull request. Always a different model family than the builder.", "Cursor or Gemini CLI", "independent_review"],
    ["Ops", "Runs routines, watchers and digests; keeps the registry and tools log current.", "Cursor CLI", "routine work"],
    ["Topic bots", "One per area (home, kids, admin). Each keeps its own notes and cannot edit shared rules.", "Cursor or Gemini CLI", "routine work"]
  ],

  routing: [
    ["Quality or high-effort coding", "Claude CLI", "A reason code is required; no reason, no Claude"],
    ["Routine, low-effort work", "Cursor or Gemini CLI", "Default for digests, formatting, small edits"],
    ["Independent review of a build", "Other family than the builder", "Cross-family by rule"],
    ["Claude cap reached", "Cursor or Gemini CLI", "Medium and high work falls back, with a note"],
    ["Anything that sends or deletes", "Draft for Oren", "Stays a draft at every trust level"]
  ]
};
