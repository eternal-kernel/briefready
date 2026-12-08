# BriefReady

Turn a vague client request into a scope checklist and an editable project brief.

[Try the live demo](https://briefready-eternals.snowychart64.chatgpt.site/) · [Browse the source](./BriefReady_Round2_Source) · [View the tests](./BriefReady_Round2_Source/tests/engine.test.cjs)

Built by Eternals for CodeAstra India 2026, Round 2. No account or API key is needed to try it.

## Judge quick start

### Option A: Test the live product (no setup)

Open the [live demo](https://briefready-eternals.snowychart64.chatgpt.site/) in a private/incognito window. No login, install, or API key is required. Follow the checklist below.

### Option B: Run the GitHub source locally (no terminal required)

1. On this repository page, click **Code → Download ZIP**.
2. Unzip the download. Open the extracted repository folder, then open **BriefReady_Round2_Source**.
3. Double-click **index.html** to open it in a browser. Keep **style.css**, **engine.js**, and **app.js** beside it. Do not open the HTML from inside the ZIP or use GitHub's code preview as the app.
4. Follow the checklist below. If your browser blocks copying from a local file, use the manual keyboard shortcut shown in the app, or use the hosted demo.

### Judge test checklist

| Action | Expected result |
| --- | --- |
| Click **Try an example → Review request**. | The original request is quoted. Homepage and services page are confirmed and appear on the checklist. The conditional contact form is not a confirmed deliverable. Both 20 and 27 December are flagged. |
| Select **Confirm 27 December → Apply decisions**. | The draft and checklist reflect 27 December; both original dates are still visible in the source quote. |
| Select **Leave unresolved → Apply decisions**. | The date conflict returns. |
| Add a line to the draft, click the copy button, and paste the result into a text editor. | Your new line is present. If automatic copying is blocked, press **Command+C** on Mac or **Ctrl+C** on Windows with the draft selected. |

### Optional: Run the automated tests

With Node.js installed, open a terminal in the repository root (the folder containing this README) and run:

```sh
node --test BriefReady_Round2_Source/tests/engine.test.cjs
```

No npm install or build step. A successful run reports no failures and covers extraction, supported conflicts, checklist behavior, applying or undoing decisions, and keeping the original request intact.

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

## Confirmed architecture and data flow


```mermaid
flowchart TD
  H["Static host serves HTML, CSS and JS"] --> UI
  P["Paste a request or load the example"] --> UI
  subgraph B["Inside the browser"]
    UI["index.html + app.js: request and controls"] --> A["engine.js: analyze the request"]
    A --> R["Structured review: original, requirements, ambiguities and conflicts"]
    R --> F["engine.js: format checklist, questions and brief"]
    R --> D["app.js: show conflict options and source quotes"]
    D -->|"Apply a choice or leave unresolved"| C["engine.js: resolve against the original review"]
    C --> F
    F --> E["app.js: render editable draft"]
    E --> O["Copy edited text to clipboard"]
  end
```

The host serves static files only. The submitted text and conflict choices are processed in memory in the browser. There is no runtime model, API, database, account, or saved draft store. Node.js is only used to run the tests.


| File | Responsibility |
| --- | --- |
| [index.html](./BriefReady_Round2_Source/index.html) and [style.css](./BriefReady_Round2_Source/style.css) | Static interface and styling |
| [engine.js](./BriefReady_Round2_Source/engine.js) | Detects wording cues and supported date/budget conflicts, retains source excerpts, and assembles the review |
| [app.js](./BriefReady_Round2_Source/app.js) | Handles input, rendering, applying or undoing decisions, editing, and copying |
| [tests/engine.test.cjs](./BriefReady_Round2_Source/tests/engine.test.cjs) | Regression tests for the rules engine |

The current build uses HTML, CSS, and vanilla JavaScript. Processing happens in the browser: the app does not send the request to a backend or persist drafts. The engine uses rules, not an LLM. It can miss implied requirements or unfamiliar date or budget formats; review the brief before sharing it.

## The biggest thing we still need to prove

**Will small agencies use BriefReady for real projects and pay for it?** The prototype shows that the workflow can run. It does not establish customer demand or willingness to pay.

The first test is to watch three small web agencies use the tool on a real inquiry with sensitive details removed. Compare it with how they normally scope a job: did it catch an issue they would have missed, and did they reuse the brief with their client? Then offer a paid pilot for collecting client answers and tracking agreed scope. A second project or a paid commitment is stronger evidence than positive feedback on the demo.

One business model to test is a freely usable core with a paid hosted team workflow. That is a hypothesis, not an existing plan or price.

## Roadmap (not shipped)

1. **Client clarification questionnaire:** turn open questions into a client-facing questionnaire. Clients export their answers; the team imports them and approves each answer before it changes the brief. No account or shared backend.
2. **Local scope version history:** save versions in the same browser, compare what changed, and restore a previous version. No cross-device sync.
3. **Deliverable acceptance criteria:** add editable “done when” checks to confirmed deliverables, flag missing checks, and include them in the copied brief.

## Project status and license

The code is publicly viewable. An open-source license has not been selected. Any licensing decision is separate from this documentation update.

ChatGPT (Dot) assisted with implementing and testing the prototype and preparing documentation.
