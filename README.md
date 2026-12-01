# Industry Triage Agent

> A Rovo agent built on Atlassian Forge that triages open Jira work items using **[YOUR INDUSTRY]** rules, so teams know what needs attention first and why.

**Hackathon:** Codegeist 2026: Build with context. Ship with confidence.
**Category:** Apps for Specialized Industries
**Bonus prizes targeted:** Best Agents (Rovo agent) · [Teamwork Graph / MCP / Marketplace: delete what does not apply]

| | |
|---|---|
| Demo video | [YouTube link] |
| Installation link | [Forge installation link] |
| Devpost submission | [Devpost link] |

---

## Table of contents

1. [The problem](#the-problem)
2. [The solution](#the-solution)
3. [Features](#features)
4. [How it works](#how-it-works)
5. [Tech stack and Forge modules](#tech-stack-and-forge-modules)
6. [Installation (for judges)](#installation-for-judges)
7. [How to test it](#how-to-test-it)
8. [Local development](#local-development)
9. [Project structure](#project-structure)
10. [Hackathon requirements checklist](#hackathon-requirements-checklist)
11. [Roadmap](#roadmap)
12. [Author and license](#author-and-license)

---

## The problem

[ROLE] working in [INDUSTRY] receive many requests every day. Urgent items such as [EXAMPLE: safety incidents, compliance breaches, expired documents] are buried among routine ones, and the rules for deciding what matters live in people's heads or in scattered documents.

**Who it is for:** [specific job role, for example "clinic operations coordinators" or "compliance analysts"].

## The solution

Industry Triage Agent lives inside Jira and Rovo Chat. A user asks a question in plain language, such as "What needs urgent attention in project KEY?". The agent reads the project's open work items, applies industry-specific rules, and explains **which rule was triggered and why** for each item.

## Features

- **Conversational triage:** ask in natural language from Rovo Chat inside Jira.
- **Live Jira data:** the agent fetches open work items from the project you name, using the signed-in user's permissions.
- **Rule-based severity scoring:** each item is rated low, medium, high or critical against explicit industry rules.
- **Explainable results:** every rating comes with the rule that triggered it.
- **Runs on Atlassian:** built entirely on Forge with TypeScript, with no external backend.

[Add or remove features here as the project grows. Only list what is built and working.]

## How it works

```
User (Rovo Chat in Jira)
        │  "What needs urgent attention in project KEY?"
        ▼
Rovo agent (rovo:agent)  ── prompt with industry instructions
        │
        ├── action: get-open-requests ──► Forge function ──► Jira REST API (as the user)
        │
        └── action: assess-risk ────────► Forge function ──► rules.ts (industry rules)
        │
        ▼
Answer: list of items, severity, and the rules that were triggered
```

1. The agent prompt tells Rovo how to behave and which actions to call.
2. `get-open-requests` queries Jira for open (not done) work items in the given project.
3. `assess-risk` scores an item's summary and description against the rules in `src/rules.ts`.
4. The agent combines both results into a clear, explained answer.

## Tech stack and Forge modules

| Area | Details |
|---|---|
| Platform | Atlassian Forge (serverless, Node.js runtime `nodejs24.x`) |
| Language | TypeScript |
| Atlassian capabilities | Jira (REST API), Rovo (agent and actions) |
| Forge modules | `rovo:agent`, `action`, `function` |
| Permission scopes | `read:jira-work` |
| Tooling | Forge CLI, npm, tsx (local rule tests) |

**How this meets the main technology requirement:** the app is built on Forge and integrates Rovo and Jira. The Rovo agent calls Forge-hosted actions that read live Jira data and apply domain rules.

## Installation (for judges)

> **Installation link:** [paste the Forge installation link here]

1. Open the installation link while logged in to your Atlassian site.
2. Choose the site and select **Jira**, then confirm the permission request (`read:jira-work`).
3. Wait for the installation to finish, then refresh Jira.
4. No further configuration is needed. [Update this line if you add settings.]

**Requirements:** a Jira Cloud site with Rovo enabled and at least one project containing open work items.

## How to test it

1. In Jira, create a few work items in any project, for example:
   - `Safety incident reported on site`
   - `Equipment overdue for inspection`
   - `Routine paperwork update`
2. Note the project key (the capital letters before the dash in an ID such as `ABC-1`).
3. Open **Ask Rovo** at the top right of Jira.
4. Open the agent list and select **Industry Triage Agent**.
5. Ask:
   - `What needs urgent attention in project ABC?`
   - `Assess the risk of the open requests in my project`
6. Expected result: the agent lists the items with a severity and the rule that was triggered. For the example items, the safety incident should rate **critical**, the overdue equipment **high**, and the paperwork **low**.

**Known limitations:** [for example, "reads up to 20 open items per request" or "rules are keyword-based in this version"].

## Local development

**Prerequisites**

- Node.js 24.22.1 or later (or another version supported by the Forge CLI)
- Forge CLI: `npm install -g @forge/cli@latest`
- An Atlassian account, an API token, and a Forge development site

**Setup**

```bash
git clone https://github.com/YOUR-USERNAME/industry-triage-agent.git
cd industry-triage-agent
npm install
forge login
```

**Common commands**

| Command | Purpose |
|---|---|
| `forge lint` | Check the manifest and code |
| `forge deploy` | Deploy to the development environment |
| `forge deploy --approve MAJOR_VERSION_RULE` | Deploy after a scope change |
| `forge install --demo-site` | First install on your demo site |
| `forge install --upgrade` | Apply new scopes after a deploy |
| `forge install list` | See where the app is installed |
| `forge tunnel` | Run the code locally while testing in Jira |
| `forge logs` | View logs from the deployed app |
| `npx tsx script/try-rules.ts` | Test the rules logic without Forge |

**Never commit** API tokens or `.env` files.

## Project structure

```
industry-triage-agent/
├── manifest.yml        # Forge modules, actions, scopes, runtime
├── package.json
├── src/
│   ├── index.ts        # Action handlers (getOpenRequests, assessRisk)
│   └── rules.ts        # Industry rules and severity scoring
├── script/
│   └── try-rules.ts    # Local test for the rules
└── README.md
```

## Hackathon requirements checklist

- [x] Built on Atlassian Forge with a manifest and Forge modules
- [x] Integrates Jira and Rovo
- [x] Rovo agent with reusable actions (Best Agents bonus)
- [ ] Installation link tested from a second account
- [ ] Demo video (under 5 minutes, public on YouTube)
- [ ] Judge instructions added to the submission form
- [ ] [Bonus module: Teamwork Graph / MCP: add when built]

## Roadmap

- [ ] Replace placeholder rules with a full [INDUSTRY] rule set
- [ ] Jira panel or dashboard showing triaged requests
- [ ] [Teamwork Graph or MCP integration]
- [ ] Configurable rules per project

## Author and license

**Author:** [Your name], [Country]
**Contact:** [email or GitHub profile]

Licensed under the [MIT License](LICENSE). [Add a LICENSE file to the repo, or change this line.]
