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
    [
     "Zaphod",
     "Chief of staff and coordinator: takes Oren's requests, splits them into cards and routes them.",
     "Builder, DevOps, Inbox and every other bot; QC bot for reviews"
    ],
    [
     "Builder",
     "Software builds: branch, draft pull request, never merges its own work.",
     "QC bot for review, then back to Zaphod with proof"
    ],
    [
     "QC bot",
     "Independent review of builds, always a different model family than the builder.",
     "Back to Builder with fixes, or to Zaphod with a pass"
    ],
    [
     "DevOps",
     "Home Assistant and home infrastructure: alerts, backups, watchdogs.",
     "Builder for code changes, Zaphod for decisions"
    ],
    [
     "Inbox",
     "Email triage: quiet daily digest, urgent items flagged.",
     "Zaphod for urgent mail, Job Scout and My Finance for their mail"
    ],
    [
     "Vestor",
     "Investing tutor and market research.",
     "Zaphod for anything that needs Oren's decision"
    ],
    [
     "My Finance",
     "Personal finance dashboard and statement tracking.",
     "Zaphod; Builder for dashboard changes"
    ],
    [
     "Job Scout",
     "Weekly job search and lead watching.",
     "Zaphod, which turns matches into cards"
    ],
    [
     "Merchant",
     "Marketplace listings and price checks.",
     "Zaphod for approvals before anything is listed"
    ],
    [
     "Dads42 CM",
     "Community manager for the Dads42 community.",
     "Zaphod for approvals; Builder for site changes"
    ],
    [
     "Studio Scale",
     "Growth work for a lighting-studio client: site health, content, weekly recap.",
     "Builder for site changes, QC bot for review"
    ],
    [
     "Seedling",
     "Research for kids' learning tools.",
     "Builder to prototype, Zaphod to report"
    ],
    [
     "Life Coach",
     "Habits and goals recap for Oren.",
     "Zaphod"
    ],
    [
     "dr eggbot",
     "Bot designer: drafts roles, prompts and rules for new bots.",
     "Zaphod to register a new bot"
    ],
    [
     "Trip ops",
     "Travel operations: itineraries, bookings and a shared trip map.",
     "Builder for map updates, Zaphod for decisions"
    ]
],

  routines: [["EOD commit and push", "Zaphod", "Weekdays 22:00", "Commits and pushes the day's work as a pull request, never straight to main", "Grok routine", "paused"], ["Token hygiene cleanup", "Zaphod", "Every 14 days", "Finds stale tokens and old access, lists them for Oren to rotate", "Grok routine", "paused"], ["Board data refresh", "Zaphod", "Every 14 days (folded into hosted backup)", "Refreshed the local board snapshot; now covered by the nightly board backup", "Grok routine", "paused"], ["Document pickup watch", "Zaphod", "Monthly, 1st", "Reminds Oren to check a pending paperwork pickup", "Grok routine", "paused"], ["Outside webhook intake", "Zaphod", "On event (webhook → router)", "Receives outside events and routes them to the right bot", "Grok routine", "paused"], ["Board reminders", "Zaphod", "Twice an hour, 07:27–22:57", "Pings Oren about due and remind-me cards (now a no-LLM cloud scheduler)", "Grok routine", "paused"], ["Board app intake", "Zaphod", "On event (webhook)", "Turns messages sent from the board app into cards or replies", "Grok routine", "paused"], ["Grok Bot feature radar", "Zaphod", "Every 14 days", "Scans release notes for new features worth adopting", "Grok routine", "paused"], ["One-off reminders", "Zaphod", "One-off, set per reminder", "Single-shot reminders for Oren, e.g. a December pickup or retiring a finished bot", "Grok routine", "live"], ["Routines-to-code conversion", "Zaphod", "One-off kickoff, then ongoing", "Moves routines to GitHub Actions and zero-token scripts, one at a time", "Grok routine", "retired"], ["Board reminders (cloud scheduler)", "Zaphod", "Twice an hour, 07:27–22:57", "Due and remind pings from the hosted board, no model involved", "Script", "disabled"], ["Board backup", "Zaphod", "Nightly", "Backs up every card to a snapshot", "Script", "live"], ["Board outbox flush", "Zaphod", "Every minute", "Sends queued board notifications", "Script", "live"], ["Weekly rules improver", "Zaphod", "Weekly, Sunday", "Proposes rule improvements; proposals only, never applies them", "Script", "live"], ["Dashboard routines sync", "Mac helper", "Daily", "Publishes this routines list from the registry to the dashboard", "GitHub Action", "live"], ["Mac git sync", "Mac helper", "Daily 23:00, with catch-up", "Syncs local repos on the Mac", "Script", "live"], ["Weekly fitness recap (Mac)", "Mac helper", "Weekly, Sunday", "Local-model recap of the week's activity data", "Script", "live"], ["Studio site monitor refresh", "Studio Scale", "Every few hours", "Checks the client site and staging: uptime, TLS, stuck orders, tag health", "Grok routine", "paused"], ["Studio site monitor", "Studio Scale", "Several times a day", "Same checks as a scheduled workflow; alerts only on a problem", "GitHub Action", "live"], ["Studio weekly recap", "Studio Scale", "Weekly, Friday 23:00", "Summary of the week's site and growth work for the client", "Grok routine", "paused"], ["Tech heartbeat (weekly)", "DevOps", "Weekly, Thursday", "Public-feed scan of home-tech news and device issues, no model", "GitHub Action", "live"], ["Tech heartbeat (home server copy)", "DevOps", "Weekly, Thursday", "Original version, replaced by the workflow above", "Script", "retired"], ["Weekly tech heartbeat review", "DevOps", "Weekly, Thursday", "Reads the heartbeat and files cards for anything worth doing", "Grok routine", "paused"], ["Sprinkler daily check", "DevOps", "Daily 20:52", "Confirms the irrigation controller ran today", "Grok routine", "paused"], ["Device reminder (one-off)", "DevOps", "One-off", "Reminds Oren about a single media-device task", "Grok routine", "paused"], ["Monthly bot memory review", "DevOps", "Monthly, 1st", "Reviews each bot's notes for stale or contradictory entries", "Grok routine", "paused"], ["Home news watch", "DevOps", "Weekly, Thursday", "Home Assistant news scan, replaced by the tech heartbeat", "Script", "disabled"], ["Portfolio backlog sync", "DevOps", "Weekly, Monday", "Syncs the project backlog into one list", "Script", "paused"], ["Workspace daily git sync", "DevOps", "Daily 22:00", "Committed workspace state; retired after EOD moved to pull requests", "Script", "retired"], ["EOD commit (home server)", "DevOps", "Weekdays 22:00", "Earlier version of the end-of-day commit", "Script", "retired"], ["Messaging recap", "DevOps", "Daily 18:00", "Digest of the day's chat threads", "Script", "disabled"], ["Critical message alerts", "DevOps / Builder", "On inbound rule match (no model)", "Pushes only critical messages to Oren's phone", "Script", "paused"], ["Local model push relay", "DevOps", "Every 15 minutes", "Relays queued pushes from the local model", "Script", "retired"], ["Local model push receiver", "DevOps", "At logon, self-heal every 5 minutes", "Receives and queues local model pushes", "Script", "retired"], ["Network watchdog", "DevOps", "Every 5 minutes", "Restarts the connection helper if it drops", "Script", "retired"], ["Gateway watchdog", "DevOps", "Every 5 minutes", "Restarts the assistant gateway if it stops", "Script", "paused"], ["Keepalive", "DevOps", "Hourly", "Keeps the always-on machine awake", "Script", "retired"], ["Home event listener", "DevOps", "At logon, always on", "Listens to Home Assistant events and forwards alerts", "Script", "paused"], ["Operations runner", "DevOps", "At logon", "Runs queued ops tasks on the home machine", "Script", "paused"], ["Local model server", "DevOps", "At logon", "Serves the small local model", "Script", "retired"], ["Gateway", "DevOps", "At logon", "Always-on assistant gateway", "Script", "paused"], ["Lock on logon", "DevOps", "At logon", "Locks the screen after a restart", "Script", "retired"], ["Home Assistant drive backups", "DevOps", "Unknown", "Copies Home Assistant backups to cloud storage", "Script", "paused"], ["System keepalive", "DevOps", "Every 5 minutes", "Pings the always-on services", "Script", "paused"], ["Usage monitor", "DevOps", "On demand only", "Reports subscription usage across the bots", "Script", "disabled"], ["Monthly ops audit", "DevOps", "Daily catch-up check, runs monthly", "Audits the home machine and routines", "Script", "paused"], ["State autocommit", "DevOps", "Daily 05:00", "Commits assistant state; retimed from every 30 minutes", "Script", "disabled"], ["Biotech opportunity watch", "DevOps", "Weekly, Monday", "Weekly research scan for a side topic", "Script", "disabled"], ["Memory dreaming promotion", "DevOps", "Nightly 03:00", "Promotes useful short-term notes into long-term memory", "Script", "paused"], ["Heartbeat, main assistant", "DevOps", "Every 30 minutes", "Liveness check for the main assistant", "Script", "disabled"], ["Heartbeat, home assistant", "DevOps", "Every 30 minutes", "Liveness check for the home assistant", "Script", "disabled"], ["Skill collection review, main", "DevOps", "Every 7 days", "Reviews the main assistant's skills for drift", "Script", "paused"], ["Skill collection review, home", "DevOps", "Every 7 days", "Reviews the home assistant's skills for drift", "Script", "paused"], ["Chat channel and tunnel", "DevOps", "Always on (not a cron)", "Chat front door and secure tunnel to the gateway", "Script", "disabled"], ["Sunburn shade rule", "DevOps", "On sun and cover events", "Closes a west-side roller shade when the sun is strong", "Script", "live"], ["Irrigation alerts", "DevOps", "On event", "Alerts on a missed or unavailable irrigation cycle", "Script", "live"], ["Power and internet alerts", "DevOps", "On event", "Alerts when Home Assistant restarts or the internet drops", "Script", "live"], ["Healthchecks heartbeat", "DevOps", "Every few minutes", "Pings an external monitor so silence raises an alert", "Script", "live"], ["Matter hub", "DevOps", "Always on", "Shares devices with the home voice assistant", "Script", "live"], ["System jobs watcher", "DevOps", "Loop every 60 seconds", "Watches the box's own jobs and flags failures", "Script", "live"], ["Board backup to git", "DevOps", "Nightly 03:45", "Commits the board snapshot after the cloud backup", "Script", "live"], ["Tech heartbeat, local AI pass", "Builder", "Weekly, Thursday", "Local-model picks from the tech heartbeat", "Script", "live"], ["HA log digest", "Builder", "Daily 07:30", "Local-model summary of Home Assistant errors", "Script", "live"], ["Inbox first pass", "Builder", "Daily 08:00", "Local-model first sort of the morning inbox", "Script", "live"], ["Bot review pre-read", "Builder", "Weekly, Monday", "Pre-reads pending bot reviews so QC starts faster", "Script", "live"], ["Change watcher", "Builder", "Daily 12:00", "Lists what changed across repos since yesterday", "Script", "live"], ["Push queue sync", "Builder", "Every 5 minutes", "Syncs the queue of phone notifications", "Script", "live"], ["Investing watch (local)", "Builder", "Sunday and weekday nights", "Local-model market watch", "Script", "disabled"], ["Weekly marketing study", "Builder", "Weekly, Sunday", "Local-model summary of a marketing course", "Script", "disabled"], ["Inbox monitor", "Inbox", "Digest Sun–Thu 08:03, plus urgent polls", "Read-only digest and urgent check across inboxes", "GitHub Action", "live"], ["Inbox agent", "Inbox", "Always on (push events)", "Triage of new mail, urgent items go to the router", "Script", "live"], ["Inbox watch renew", "Inbox", "Every 6 days", "Renews the mail push subscription", "Script", "live"], ["Weekday quiet inbox", "Inbox", "Weekdays 08:00", "Quiet-hours triage of the inbox", "Grok routine", "paused"], ["Urgent relay", "Inbox", "On event (webhook)", "Relays urgent mail to Zaphod", "Grok routine", "paused"], ["Client thread watch", "Inbox", "Weekdays 08:00–19:00", "Watched one client thread hourly", "Grok routine", "retired"], ["Client status deck", "Inbox", "Tue and Fri 10:00", "Built a short client status summary", "Grok routine", "retired"], ["Sunday weekly investing review", "Vestor", "Weekly, Sunday 10:00", "Weekly review of the watch list", "Grok routine", "paused"], ["Drop alert", "Vestor", "Hourly on weekdays, afternoon", "Flags large drops in the watch list", "Grok routine", "paused"], ["Afternoon movers and news", "Vestor", "Weekdays 17:17", "Movers of the day with headlines", "Grok routine", "paused"], ["Midday catalysts brief", "Vestor", "Weekdays 14:31", "Upcoming catalysts before the US open", "Grok routine", "paused"], ["US open context brief", "Vestor", "Weekdays 16:00", "One-page context at the US open", "Grok routine", "paused"], ["Catalyst 24h advance ping", "Vestor", "Weekdays 14:30", "Heads-up on events due within a day", "Grok routine", "paused"], ["Tech movers ping", "Vestor", "Weekdays 17:30", "Biggest tech movers worldwide", "Grok routine", "paused"], ["Pre-open social scan", "Vestor", "Weekdays 15:00", "Scans social feeds before the open", "Grok routine", "paused"], ["Outside webhook intake", "Vestor", "On event (webhook)", "Receives routed events for Vestor", "Grok routine", "paused"], ["Finance mail watch", "My Finance", "Weekly, Saturday 08:08", "Looks for new statements in the inbox", "Grok routine", "paused"], ["Memory export to git", "My Finance", "Weekly, Sunday", "Exports the bot's notes to a repo", "Grok routine", "paused"], ["Outside webhook intake", "My Finance", "On event (webhook)", "Receives routed events for My Finance", "Grok routine", "paused"], ["Weekly job search", "Job Scout", "Weekly, Sunday 08:00", "Searches new roles and posts matches to the board", "GitHub Action", "live"], ["Job leads watch", "Job Scout", "Weekly, Saturday 15:00", "Checks a short list of employers for new openings", "Grok routine", "paused"], ["QA sweep", "QC bot", "Twice a week", "Re-runs checks on recent builds", "Grok routine", "paused"], ["Outside webhook intake", "QC bot", "On event (webhook)", "Receives review requests", "Grok routine", "paused"], ["Weekly life-coach recap", "Life Coach", "Weekly, Sunday 21:00", "Weekly summary of habits and goals", "Grok routine", "paused"], ["Marketplace scan", "Merchant", "Every 3 days", "Checks listings and prices on the marketplace", "Grok routine", "paused"], ["Outside webhook intake", "Merchant", "On event (webhook)", "Receives routed events for Merchant", "Grok routine", "paused"], ["Outside webhook intake", "Dads42 CM", "On event (webhook)", "Receives routed events for the community", "Grok routine", "paused"], ["Live family map update", "Trip ops", "About twice a week", "Refreshed the shared trip map", "Grok routine", "retired"], ["Trip email watch", "Trip ops", "Daily", "Looked for booking changes in mail", "Grok routine", "retired"], ["Live trip map (Mac)", "Trip ops", "Unknown", "Mac copy of the map refresh", "Script", "live"], ["Paused trip routines (2)", "Trip ops", "Unknown", "Two placeholder routines kept for history", "Grok routine", "retired"], ["Inbox cancelled routines (2)", "Inbox", "Unknown", "Two cancelled placeholders kept for history", "Grok routine", "retired"]],

  activity: {"kpi": [["PRs merged", 320], ["PRs opened", 400], ["QC and audit PRs", 51], ["Deploy and launch PRs", 36], ["Commits in the ops repo", 633]], "types": ["Studio site", "Ops and rules", "Board", "Extras pages", "Community site", "Kids tools", "Other", "Investing lab"], "weeks": [["2026-05-11", 0, 0, 0, 0, 1, 0, 0, 0], ["2026-05-18", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-05-25", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-06-01", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-06-08", 0, 0, 0, 0, 0, 0, 1, 0], ["2026-06-15", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-06-22", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-06-29", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-07-06", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-07-13", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-07-20", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-07-27", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-08-03", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-08-10", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-08-17", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-08-24", 0, 0, 0, 0, 0, 0, 0, 0], ["2026-08-31", 3, 2, 0, 0, 0, 0, 0, 0], ["2026-09-07", 11, 2, 0, 0, 0, 0, 0, 0], ["2026-09-14", 1, 1, 0, 4, 2, 0, 0, 0], ["2026-09-21", 0, 1, 0, 2, 0, 0, 0, 0], ["2026-09-28", 7, 3, 0, 3, 3, 0, 0, 0], ["2026-10-05", 11, 0, 0, 4, 0, 0, 0, 0], ["2026-10-12", 25, 0, 0, 7, 1, 0, 0, 0], ["2026-10-19", 4, 0, 0, 5, 0, 0, 0, 0], ["2026-10-26", 6, 16, 7, 5, 5, 5, 6, 5], ["2026-11-02", 1, 5, 3, 0, 4, 0, 0, 0], ["2026-11-09", 2, 1, 1, 0, 0, 1, 0, 0], ["2026-11-16", 27, 18, 19, 0, 0, 4, 0, 0], ["2026-11-23", 32, 1, 1, 0, 1, 1, 0, 1], ["2026-11-30", 10, 19, 4, 0, 1, 1, 2, 1]], "milestones": [["2026-09-06", "Ops and rules", "Build", "Operating model for the coordinator bot written down"], ["2026-09-07", "Studio site", "Build", "Cart icon, shipping zones and product variation fixes"], ["2026-09-12", "Investing lab", "Audit", "Strategy research round ends with an honest no-promotion result"], ["2026-09-19", "Extras pages", "Build", "First trip-planning page on its own subdomain"], ["2026-09-21", "Ops and rules", "Build", "Inbox triage agent added"], ["2026-09-23", "Extras pages", "Deploy", "Hub put behind a server-side password gate"], ["2026-09-29", "Studio site", "Deploy", "Pre-launch pass: staging hidden from search, shop grid fixes"], ["2026-10-02", "Community site", "Build", "Signup log and owner alert on every new signup"], ["2026-10-11", "Studio site", "Audit", "Pre-launch pass on product page and checkout speed"], ["2026-10-12", "Studio site", "Build", "Shopper backlog: spam guard, option states, homepage"], ["2026-10-13", "Studio site", "Build", "Feel passes: header, hero and image motion"], ["2026-10-14", "Studio site", "Build", "Add-to-cart confirmation toast and layout-shift fixes"], ["2026-10-15", "Community site", "Audit", "Hosting hardened: no repo or private files served"], ["2026-10-19", "Board", "Build", "Proof before done, plus per-bot trust levels"], ["2026-10-24", "Studio site", "Build", "Catalog validator added to CI"], ["2026-10-26", "Ops and rules", "Audit", "Repo consolidation audit: READMEs, owners, archives, rules-as-code v1"], ["2026-10-26", "Community site", "Audit", "Secret scan added to CI; stray tool configs removed"], ["2026-10-26", "Board", "Audit", "QC pass: thread authors, deploy guard refuses stale checkouts"], ["2026-11-02", "Board", "Build", "Coordinator and Workflows tabs added to the hub"], ["2026-11-03", "Ops and rules", "Build", "Rules R17–R18: shared rules read-only, Bot/Session trailers"], ["2026-11-08", "Kids tools", "Build", "Two learning prototypes added"], ["2026-11-10", "Kids tools", "Build", "Practice page added to the family portal"], ["2026-11-11", "Studio site", "Audit", "Launch content fixes: full product descriptions, image checks"], ["2026-11-17", "Studio site", "Audit", "Pre-cutover pass: QA widget, tags, mail-auth checks"], ["2026-11-18", "Ops and rules", "Build", "Weekly tech heartbeat moves to GitHub Actions"], ["2026-11-18", "QA bot", "Audit", "QC should-fixes: injection guard, confusables, citations"], ["2026-11-18", "Studio site", "Audit", "Site monitor QC should-fixes (two rounds)"], ["2026-11-18", "Board", "Build", "DevOps tab: audit evidence and routines registry sync"], ["2026-11-20", "Ops and rules", "Audit", "Four failing workflows fixed with an honest trail"], ["2026-11-21", "Ops and rules", "Audit", "Token-efficiency rule R19 and an efficiency audit"], ["2026-11-24", "Studio site", "Build", "Studio hub: board, stats and QA admin on one host"], ["2026-11-25", "Board", "Deploy", "Offline CI for unit tests; dependency bumps merged"], ["2026-11-26", "Studio site", "Build", "Hub logins, Users tab, staging orders view with personal data stripped"], ["2026-11-28", "Studio site", "Audit", "Privacy page and hub follow-ups reviewed"], ["2026-12-02", "Studio site", "Build", "Product page v2, gated to a single test page"], ["2026-12-03", "Studio site", "Build", "Product page v3 built behind the same gate"], ["2026-12-03", "Ops and rules", "Build", "Routines list synced to the dashboard by a workflow"], ["2026-12-03", "Ops and rules", "Build", "Local-model weekly recap and a new helper bot registered"], ["2026-12-03", "Board", "Build", "CI runs hosted server tests"], ["2026-12-04", "Studio site", "Audit", "Product page v4 QC recheck and follow-ups"], ["2026-12-04", "Studio site", "Deploy", "Deploy workflow writes function config from repo variables"], ["2026-12-06", "Other", "Build", "This demo board: routines, activity and the full bot team"]]},

  routing: [
    ["Quality or high-effort coding", "Claude CLI", "A reason code is required; no reason, no Claude"],
    ["Routine, low-effort work", "Cursor or Gemini CLI", "Default for digests, formatting, small edits"],
    ["Independent review of a build", "Other family than the builder", "Cross-family by rule"],
    ["Claude cap reached", "Cursor or Gemini CLI", "Medium and high work falls back, with a note"],
    ["Anything that sends or deletes", "Draft for Oren", "Stays a draft at every trust level"]
  ]
};
