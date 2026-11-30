# Owner's preferences for the video

The owner's rules that are about this folder, the product video of LeadSense. An agent that works on the video reads this file and follows it from the first turn. When the owner gives a new rule for the video or changes one, this file is updated in the same turn.

The owner's other rules (replies, staying inside the repository, the size of a task, the two agents, history, tests, documents, background work) are in `../PREFERENCES.md` and hold here as well. The owner's own words win over both files.

Last updated: 2026-11-30 (checkout `leadsense-vid-work`: the file made, with its first rule; the owner asked for the rule to stand in the video folder's preferences file and only there, and the folder had none).

## 1. Only the video is worked on in this repository

- **The video, nothing else.** "We are only going to work in this repo on the video ... The project is split off somewhere else so we are not going to work on that. We are going to just work on the video." (2026-11-30, checkout `leadsense-vid-work`.) Read as:
  - The work here is the film: this folder (its plan, its list, its code and tests) and the records about it at the root of the repository.
  - The product, LeadSense itself, is not worked on here: no item of the product's list in `../TODO_CHECKLIST.md` is started, cut, planned further or decided, and no file under `../app/`, `../frontend/`, `../alembic/` or `../tests/` is changed. Those items and files stay as they are; the product's work is done where the owner keeps it, and that place is not looked for or opened.
  - The product's files in this repository are still read where the film needs a fact: the film may only show what the product does, so its claims are checked against this copy of the code. Read, never changed.
  - Tasks, "Next" and progress are the video's: a percentage is the video list's (`TODO.md` here), and the product's list is not counted in.
  - The owner's direction on scope (many sources; `../PREFERENCES.md` section 10) stays written as the owner gave it. Its product items (3.7 to 3.13, decision D6) are not worked here; what it means for the film is video decision O13 in `TODO.md`, which stays open.
  - `npm run check` after every change to the video. pytest is the product's suite; it is run only to show that nothing of the product was touched.
- Both subagents get this rule in their brief.
