# Owner's preferences and rules

Every rule and preference the owner has given for this project, in one place. An agent that starts work here reads this file first and follows it from the first turn. When the owner gives a new rule or changes one, this file is updated in the same turn.

Each rule has the date it was given and, where the owner's words left room, how it is read. The owner's own words win over this file.

Last updated: 2026-11-30 (checkout `leadsense-vid-work`: the rule that only the video is worked on in this repo was taken out of this file on the owner's word, "only add it to that one"; it stands in `saas-video/PREFERENCES.md`, the preferences file of the video folder, and there only; this file has no section 12). Before that: 2026-11-30 (checkout `leadsense-vid-work`: that rule written here as section 12). Before that: 2026-11-30 (checkout `leadsense-vid-work`: one task for each agent, one at a time, and the rule on small tasks, said again with the round that started the agents, sections 3 and 4). Before that: 2026-11-30 (checkout `leadsense-vid-main`: the hourly test routine removed on the owner's word, section 11). Before that: 2026-11-30 (checkout `leadsense-vid-main`: the scope of the product set by the owner, many sources and not GitHub alone, section 10). Before that: 2026-11-30 (checkout `leadsense-vid-main`: an hourly test routine asked for by the owner again, section 11). Before that: 2026-11-30 (checkout `leadsense-vid-dev`: never out of the project's folder and nothing looked up outside it, section 2; the agents' brief, section 4). Before that: 2026-11-29 (checkout `leadsense-vid`: one task for each agent and the rule on small tasks said again with the round that started the agents, sections 3 and 4; the choice of tasks left to the agent, section 4). Before that: 2026-11-29 (checkout `leadsense-video-edit`: the hourly test routine removed on the owner's word, and the rule said again, section 11). Before that: 2026-11-29 (checkout `leadsense-video-edit`: an hourly test routine asked for by the owner, section 11). Before that: 2026-11-29 (checkout `leadsense-video-try`: one task for each agent in the round that started them, section 4; the rule on small tasks said again, section 3).

## 1. Replies

- **Short.** Concise explanations, short replies, under five bullets. (2026-11-26, restated since.)
- **No offers.** Do not offer future actions or end with suggestions nobody asked for. Recommendations are fine when the owner asks for them. (2026-11-26, 2026-11-27.)
- **Promises in their own section.** If a reply really promises a task, the promise stands in its own named section at the very end ("Promises"), never in the body. No promise, no section. (2026-11-27.)
- **Say what is next.** End every reply with a short "Next" section: the next item on the list and anything that waits for the owner. It is information only: not a promise, not an offer, and nothing in it starts until the owner says so. (2026-11-28: "keep telling me whats next so i dont need to ask".)
- **Open decisions as one table.** Everything that waits for the owner in one table: what it means in plain words, the options, the agent's pick. Not one question at a time. Anything that needs the owner's credentials, real hardware or personal details is parked until the owner brings it up. (2026-11-28.)

## 2. Stay inside the repository

- Read and create nothing outside the repo root. (2026-11-26, restated for every project.)
- **Never out of this folder, and nothing looked up outside it.** "Never ever goes out of this folder (like this current project one folder) and never ever tries to look up anything else outside of this." (2026-11-30, checkout `leadsense-vid-dev`.) Read as: the project's folder, the repo root, is the whole of the work. Nothing outside it is read, listed, searched or written: no other checkout, no other project, no home folder. Nothing is looked up outside it either, on any subject: no web search, no web page, no docs site, no MCP lookup (section 6 named AI models and benchmarks; this is wider). What the work needs is taken from the files here; what the files do not hold is written down as not known, or asked of the owner. Three things this reading leaves as they are, said here so that they are not done unseen: the installed tools the commands run with (Python, Node, git) are used and not explored; the packages are installed from the network once, when the owner asks for a checkout to be set up, into `.venv/` and `saas-video/node_modules/` here; and the agent's own memory, which the app keeps and which is no folder on this machine, is used as before. Both subagents get this rule in their brief.
- Temporary files, caches and the virtual environment live inside it: `.venv/` and `TMPDIR=$PWD/.venv/tmp` (git-ignored). `pip` with `--no-cache-dir` and `PIP_CONFIG_FILE=/dev/null`; no `uv`, its cache is in the home folder. For the video: `npm_config_cache` and `HOME` under `.venv/tmp` as well. The commands are in `PROJECT_WALKTHROUGH_AND_LESSONS.md`, section 8.

## 3. Size of a task

- **Never a large or multi-part task in one turn.** Split it into small items in the todo list and do one per turn; the rest waits for later turns. (2026-11-27, restated 2026-11-28.)
- **If an item grows while it is being done, split it:** the rest becomes a new item with the next free number, placed right after, and only the first part is done. (2026-11-28.)
- **A task that is even a little too big is split.** Whenever a task gets a little too big, it is split into several small ones; only one is done at a time, and the others are added to the todo list so that they can be done later. The bar is low on purpose: when in doubt, split. This holds before a task is started (cut it in the list first, then do the first part) as well as while it is being done. (2026-11-29: "whenever a task gets a little too big, split it into multiple small ones and do only one at a time. Add those small ones to to-do so that we can do it later." Said again the same day in `leadsense-video-core`: "Whenever a task gets a little too big, just split it into multiple ones and add them to to-do." And in `leadsense-video-try`: "keep them small if the task is a little too big. Then break them into multiple small ones and add them to to-do.", and again: "if the task gets too long, then just split them into bite-sized pieces and add them to to-do." And in `leadsense-vid`: "if the tasks get a little too long, then just split them into bite-sized pieces and add them to the to-do. We are going to only work on one at a time." And in `leadsense-vid-work`, 2026-11-30: "If the task gets a little too big then just split them into multiple small ones and add them to the to-do.")
- **"Go ahead" means the item that was named,** nothing more. No heavy or long tasks. (2026-11-27.)
- **Each item in the list can be done cold:** why, files, steps, tests, done when. (2026-11-27.)

## 4. Agents

- **Never more than two agents, ever.** The cap is on agents that exist, not on how many run at once. (2026-11-28, said several times.)
- **The same two are reused** for all later work. No fresh pair per round, no third agent for a special job. Here they are `builder` (does one list item, the only writer of tracked files) and `reviewer` (independent check of one finished item, writes only under `.venv/tmp/review/`).
- **Each has a role and two tasks in a round.** "Instead of one task each, we are going to assign two tasks each" (2026-11-29, to speed things up; until then it was one task each, 2026-11-28). Read as: each agent gets two list items in a round, one after the other, never both in one brief; the second is sent when the first has been checked against the files. The size of each is checked before it is sent: a task that is a little too big is split into smaller items in the todo, and the agent takes the first part. Two is the most, not a number to fill with large tasks. **The number is the owner's to set, round by round:** in checkout `leadsense-video-try` (2026-11-29) the owner started the agents with "assign one task each and keep them small". Read as: one task each from that round on, until the owner names another number. Said again in the next round: "We are going to work one at a time only, one at a time, each agent." And in checkout `leadsense-vid` (2026-11-29), with the round that started the agents: "We are going to only work on one at a time." One task each stands. Said again in checkout `leadsense-vid-work` (2026-11-30), with the round that started the agents: "fire up two agents and assign the task to both of them, only one at a time." Read as: the named item goes to the builder and its independent check to the reviewer, one task each, the second after the first.
- **Say first which task goes to which agent,** every round, in plain words. That list is information, not a promise. (2026-11-28.)
- **The agent decides the task assignment.** "You can decide the task assignment" (2026-11-28): which item goes to which of the two agents, and in what order, is the main agent's to decide, inside every other rule here (two agents, the number of tasks the owner set, the list's order unless there is a written reason). It is still announced before each round. Read as a delegation, not as an order to start: work starts when the owner says so. Said again in checkout `leadsense-vid` (2026-11-29): "assign them the tasks that you think are the best for them".
- **No new work for the agents until the owner says so** ("continue", or a named item). (2026-11-28.)
- **A finished item gets its independent review.** Read from "then whats stopping? review it" (2026-11-28): when the builder finishes an item, the reviewer checks it in the same round if it is free, without waiting to be asked.
- **The agents get every rule in this file** in their brief: one task, inside the repo and never out of it, no git writes, nothing looked up online or anywhere outside the folder (section 2), no further agents.

## 5. History

- **"Never change the history or contaminate it."** (2026-11-28, standing.) Read as:
  - Git: no amend, rebase, reset, squash, force-push or other rewriting. No commit, stash, branch change or push unless the owner asks. Commits are the owner's.
  - Records: the journal, the logs and earlier entries are append-only. New entries are added; old ones are not rewritten or deleted.
  - No scratch files, stray commits or unrelated changes mixed into the tree.

## 6. Nothing looked up online about AI models or benchmarks

- Never fetch AI model details or benchmarks of any kind from an online source: no web search, web pages, docs sites or MCP lookups. This holds for the main agent and for both subagents. Model choices are the owner's. (2026-11-28, standing.)

## 7. Tests

- Concise, offline tests with pytest. Every outside service is mocked (HTTP, the GitHub API, the network): no real keys, tokens or logins. (2026-11-26, 2026-11-27.)
- Run the full suite after every code change. For the video, `npm run check` as well.

## 8. Security first

- Security is the top priority: work is ordered security-first, every change is looked at for its effect on security, and the security phase stays at the top of `TODO_CHECKLIST.md`. (2026-11-27.)

## 9. Living documents

- Three files at the repo root are kept current, in detail, with every task: `TODO_CHECKLIST.md`, `PROJECT_JOURNAL.md` (newest entry first), `PROJECT_WALKTHROUGH_AND_LESSONS.md`. They hold decisions, trade-offs, debugging steps and lessons, so that a reader can follow the whole project. Created if missing; no fourth file unless asked. (2026-11-27.)
- This file, `PREFERENCES.md`, was asked for by name. (2026-11-28.)

## 10. Plans and decisions

- **Creative or multi-phase work is planned first:** a full written plan of every phase and the whole lifecycle, and a maintained todo list, before anything is built. For the video: `saas-video/PRODUCTION_PLAN.md` and `saas-video/TODO.md`. (2026-11-27.)
- **Design is the agent's.** "Design is not my thing": do not ask design questions. Decide, write the reason down, have it checked independently by the reviewer, add tests where they help. (2026-11-28.)
- **The owner keeps:** rights and licence, publishing, commits, and scope.
- **The scope, as the owner set it** (2026-11-30, checkout `leadsense-vid-main`): "what we are going for is not just GitHub. We can find the signal-based leads from multiple sources. Reddit is one of them ... VC pages or something like that ... some product launch websites ... If we even have some kind of scraper, then what we can do is just integrate it into the app and scrape websites like LinkedIn and all ... not just GitHub. Also we can even insert our own list." Read as: the product is to find leads from many sources, not GitHub alone: Reddit, VC pages, product-launch sites, sites read by a scraper such as LinkedIn, and the owner's own list. It is a direction, not an order to build: it is cut into small items in `TODO_CHECKLIST.md` (3.7 to 3.13), and what it leaves open is asked in one table there (D6) and in video decision O13. Nothing is built until the owner names an item.

## 11. Background work

- Nothing is left running after a turn: no background tasks, monitors, routines or agents. (2026-11-28.)
- **The one exception is a routine the owner asks for by name.** "You can set up automated tests for an interval of 1 hour and run one of those once right now" (2026-11-29, checkout `leadsense-video-edit`). Read as: one hourly routine that runs pytest and `npm run check`, changes nothing, says nothing when both pass and reports in a few lines when one fails. Its id is given to the owner and written in the journal, so that it is easy to remove; it is removed as soon as the owner says so. Nothing else is left running.
- **Said again, and the routine removed.** "I don't want anything in the background. Close or delete them ... They just should not be there." (2026-11-29, a few minutes after the routine was set up.) The routine was deleted before its first scheduled run. Read as: the rule above holds with no exception standing; when the owner asks to clean up, check routines across the whole account, background tasks, monitors, agents, processes from this folder, open ports and the git stash, remove what is this project's, and name what belongs to other work without touching it.
- **Asked for again.** "Run the tests one time and also schedule the automated test thing for a 1-hour interval. Only run them once right now" (2026-11-30, checkout `leadsense-vid-main`). Read as: the same one hourly routine as before (pytest and `npm run check`, changes nothing, says nothing when both pass, one line when one fails), and one run by hand at the time of asking, with its result told to the owner. It is the one thing left running; its id is in the journal; it is removed as soon as the owner says so.
- **And removed again.** "Delete the automations and background tasks that we scheduled" (2026-11-30, the same checkout, at the end of the chat). The routine was deleted; no run of it had reached the chat. The rule stands with no exception standing: nothing is left running. The clean-up looks only at this chat's own routines, tasks and agents and at processes from this folder (section 2).
