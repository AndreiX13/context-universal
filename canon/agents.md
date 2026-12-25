# Canon — Teams of AI agents: leads, workers, checks

> Owner, 25 Dec 2026: "tot ce facem trebuie să fie eficient, bine optimizat și antrenat" (everything we
> build has to be efficient, well optimised and trained). Applies to any project that gets more than one
> agent. Deep single-goal loops: [`skills/agent-harness`](../skills/agent-harness/SKILL.md).

## The rules

1. **Start with one agent and skills. Add a second only for a reason you can name.** Three reasons hold:
   the context gets measurably too full, the work splits into independent parallel parts, or one agent
   mixes up its tools or instructions. A third-party check is the fourth common case: whoever made
   something is a poor judge of it.
2. **Split by context, never by org chart.** "One agent per department" copies the company, not the work.
   Give an agent a piece that needs little from the rest and returns a short result.
3. **A lead saves the owner's time only through a mandate.** Write three lists: what it decides alone,
   what goes to the owner, what it never does. Without them it is one more person asking questions.
4. **One level.** The lead runs as the main session and starts its workers directly. No lead of leads.
5. **Limits live in the harness, not in the prompt.** Step caps, one worker at a time, no nesting, blocked
   commands: settings and hooks. A number written in a prompt is a wish.
6. **Count with a script, judge with a model.** Whatever can be counted or searched (length, links,
   banned words, a figure missing from the sources) is a script, run before the checking agent.
7. **Files between agents, verdicts to the lead.** Workers write to disk and return a path and one line.
8. **A brief has four parts:** the result, the starting files, what is out of scope, what to send back.
9. **Two reworks, then the owner.** Rework goes to the same agent as a closed list.
10. **Questions travel in one batch,** each with a recommendation and what happens without an answer.
11. **Autonomy is earned per type of task,** on a written score, and widened by the owner.
12. **Rules cost something.** Agents pile them up. Cap the lessons file; a new rule needs the owner's words
    or a proven mistake, with its date. An agent's own choice never becomes a rule.
13. **Short sessions.** Every step re-reads the whole conversation. Close the session when the batch is
    done and start the next one from files.

## "Training" an agent

Nobody retrains the model. What improves is everything around it:

1. **Real cases first.** Collect finished work the owner accepted and mistakes that really happened.
   Ten are enough to start.
2. **Accepted work must pass, known mistakes must fail.** Run the checks on both. If accepted work fails,
   the check is wrong.
3. **Plant errors to test the checker:** changes of meaning a script cannot see ("may" turned into "must",
   a condition dropped, a date moved). Also give it a clean piece, to see whether it invents problems.
4. **Each correction from the owner becomes** a script rule with a test, if it can be counted; otherwise one
   row in the capped lessons file.
5. **Change one thing at a time** and compare quality and consumption with the previous run.

## The evidence (read 25 Dec 2026)

| Finding | Source |
|---|---|
| Several enterprise deployments did better with one agent plus skills than with a team of subagents, often cheaper and faster; warns against "the agent architecture becoming a copy of their org chart"; ten golden examples are enough to start | [Anthropic, 22 Oct 2026](https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop) |
| 260 configurations: from +80.8% on work that splits well to -70.0% on sequential planning; without central checking, errors spread more | [arXiv 2512.08296](https://arxiv.org/abs/2512.08296) |
| 1,600+ annotated traces: failures fall into system design, misalignment between agents, and task verification | [arXiv 2503.13657](https://arxiv.org/abs/2503.13657) |
| Multi-agent systems use about 15 times the tokens of a chat | [Anthropic engineering](https://www.anthropic.com/engineering/multi-agent-research-system) |
| Agents praise their own work; a separate, sceptical checker is easier to tune | [Anthropic engineering](https://www.anthropic.com/engineering/harness-design-long-running-apps) |
| Clear, prescriptive instructions worked best on shared limits (urgent fixes merged: 20% to 100% for one model); fines and peer pressure did not. A new rule appeared in more than 1 in 5 sampled sessions, a deleted one in about 1 in 100 | [Anthropic, multi-agent governance](https://www.anthropic.com/research/multi-agent-governance) |
| One team asked another agent for permission 61,435 times in a day and took on 11 more agents for the paperwork | [Anthropic Institute, 15 Dec 2026](https://www.anthropic.com/institute/scaling-agents) |
| Autonomy "in proportion to demonstrated reliability", tracked per kind of task; questions batched for people | [Claude blog, 24 Jun 2026](https://claude.com/blog/building-effective-human-agent-teams) |

These are mostly one vendor's own measurements. The numbers show a direction, not what another team will get.

## Claude Code, the settings that matter (docs read 25 Dec 2026)

- `claude --agent <name>` runs a whole session as that agent; `Agent(a, b)` in its `tools` limits which
  workers it may start (only when it is the main session).
- `maxTurns`, `effort`, `omitClaudeMd`, `hooks` in the agent file. A worker on the session's model inherits
  the session's effort unless its file sets one.
- `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=1`: one worker at a time (a resumed one is not blocked).
  `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1`: workers cannot start workers.
- "Agent teams" is a separate, experimental feature, off by default, and uses significantly more tokens.
- Sources: [subagents](https://code.claude.com/docs/en/sub-agents), [environment variables](https://code.claude.com/docs/en/env-vars), [agent teams](https://code.claude.com/docs/en/agent-teams).
