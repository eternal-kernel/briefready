# BriefReady

Turn a vague client request into a scope checklist and an editable project brief.

[Try the live demo](https://briefready-eternals.snowychart64.chatgpt.site/) · [Browse the source](./BriefReady_Round2_Source) · [View the tests](./BriefReady_Round2_Source/tests/engine.test.cjs)

Built by Eternals for CodeAstra India 2026, Round 2. No account or API key is needed to try it.

## Problem

Freelancers and small web agencies often get project requests in emails or chat messages. One message can mix firm requirements, nice-to-haves, vague expectations, and conflicting deadlines. If a team quotes or starts work before resolving those differences, it can end up doing work it never agreed to.

## Solution

Paste the request. BriefReady keeps the original wording, separates confirmed requirements from tentative items, ambiguities, conflicts, and missing decisions, then drafts a deliverables checklist and questions for the client. You can resolve a flagged conflict against the original wording, edit the result, and copy it. The output is a draft for review, not a contract or client approval.

## Example workflow

In the demo, click **Try an example → Review request** to load this fictional inquiry:

> Build a modern website quickly. It must have a homepage and a services page. A contact form would be nice if it fits the budget. We want to launch on 20 December, but the owner told me 27 December.

1. **Review the draft.** The homepage and services page are confirmed and appear on the checklist. The contact form is conditional, so it stays off the confirmed checklist. “Modern” and “quickly” need clarification. Both launch dates are flagged, and the original request remains quoted.
2. **Ask the client.** Which launch date is final? What budget would cover the contact form? What example sites capture the look they want?
3. **Record the answer.** Suppose the client confirms 27 December. Select **Confirm 27 December → Apply decisions**. The brief and checklist update without changing the original quote. If no date has been confirmed, leave the conflict unresolved.
4. **Edit and copy.** Adjust the wording, copy the brief, and share it with the client through your usual channel. BriefReady does not send it for you.

## Tech stack and architecture

**Request → rules engine → structured review → editable brief and checklist → copy.**

| File | Responsibility |
| --- | --- |
| [index.html](./BriefReady_Round2_Source/index.html) and [style.css](./BriefReady_Round2_Source/style.css) | Static interface and styling |
| [engine.js](./BriefReady_Round2_Source/engine.js) | Detects wording cues and supported date/budget conflicts, retains source excerpts, and assembles the review |
| [app.js](./BriefReady_Round2_Source/app.js) | Handles input, rendering, applying or undoing decisions, editing, and copying |
| [tests/engine.test.cjs](./BriefReady_Round2_Source/tests/engine.test.cjs) | Regression tests for the rules engine |

The current build uses HTML, CSS, and vanilla JavaScript. Processing happens in the browser: the app does not send the request to a backend or persist drafts. The engine uses rules, not an LLM. It can miss implied requirements or unfamiliar date or budget formats; review the brief before sharing it.

### Run and test locally

Open `BriefReady_Round2_Source/index.html` in a browser, or serve that directory with a static server. From the repository root, run `node --test BriefReady_Round2_Source/tests/engine.test.cjs`. Use the demo workflow above as a browser smoke test: apply a date decision, edit a line, and verify the edit is present when you paste the copied brief.

## The biggest thing we still need to prove

**Will small agencies use BriefReady for real projects and pay for it?** The prototype shows that the workflow can run. It does not establish customer demand or willingness to pay.

The first test is to watch three small web agencies use the tool on a real inquiry with sensitive details removed. Compare it with how they normally scope a job: did it catch an issue they would have missed, and did they reuse the brief with their client? Then offer a paid pilot for collecting client answers and tracking agreed scope. A second project or a paid commitment is stronger evidence than positive feedback on the demo.

One business model to test is a freely usable core with a paid hosted team workflow. That is a hypothesis, not an existing plan or price.

## Roadmap (not shipped)

1. **Client clarification links:** collect answers to open questions and bring them back into the brief for review.
2. **Scope history:** compare revisions and restore previous versions after changes.
3. **Optional AI-assisted extraction:** suggest subtler requirements with source excerpts a reviewer can verify, while retaining the local rules-based workflow.

## Project status and license

The code is publicly viewable. An open-source license has not been selected. Any licensing decision is separate from this documentation update.

ChatGPT (Dot) assisted with implementing and testing the prototype and preparing documentation.
