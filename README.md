# Learn Yourself

A patient **learning companion** plugin for Claude — it turns the things *you*
struggled with into guided, hands-on lessons for other curious learners.

> Status: scaffold (v0.1.0). Structure is production-ready; lesson content is
> templated and marked `TODO (owner fills in)`.

## What's inside

```
learn-yourself/
├── .claude-plugin/
│   ├── plugin.json          # plugin manifest (name, version, author)
│   └── marketplace.json     # lets people add this repo as a marketplace
├── skills/
│   ├── learn-yourself/      # entry skill — routes a learning session
│   │   └── SKILL.md
│   ├── struggle-to-lesson/  # CORE: turn a struggle into a lesson
│   │   └── SKILL.md
│   └── teach-a-concept/     # clean teaching loop
│       ├── SKILL.md
│       └── references/
│           └── pedagogy.md  # bundled resource (progressive disclosure)
├── commands/
│   ├── learn.md             # /learn <topic>
│   └── struggle.md          # /struggle <thing you got stuck on>
├── agents/
│   └── tutor.md             # patient one-on-one tutor subagent
├── hooks/
│   ├── hooks.json           # SessionStart hook registration
│   └── load-profile.js      # injects learner profile for cross-session memory
├── .mcp.json                # optional MCP servers (empty by default)
├── .gitignore
├── LICENSE
└── README.md
```

## Install (for testing, before any marketplace approval)

Anyone can install straight from the Git URL:

```
/plugin marketplace add codevantage/learn-yourself
/plugin install learn-yourself@learn-yourself-marketplace
```

(or point at the local folder during development).

## Validate before publishing

```
claude plugin validate
```

Checks `plugin.json`, skill/command/agent frontmatter, and `hooks/hooks.json`.

## Publish

1. Push this repo to GitHub.
2. Share the URL — installable immediately (see above).
3. For discovery, submit to the official directory via the plugin submission form;
   review takes a few days.

## Optional: add an MCP server

`.mcp.json` is empty by default. To add a backend tool, populate it, e.g.:

```json
{
  "mcpServers": {
    "learn-backend": {
      "command": "node",
      "args": ["${CLAUDE_PLUGIN_ROOT}/server/index.js"]
    }
  }
}
```

## TODO before launch

- [ ] Fill the `TODO (owner fills in)` blocks with YOUR real struggles → lessons.
- [ ] Rename the plugin if "learn-yourself" isn't final.
- [ ] Replace the `codevantage/learn-yourself` GitHub path with the real repo.
- [ ] Decide whether the SessionStart profile hook stays (cross-session memory).
