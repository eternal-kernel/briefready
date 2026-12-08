# BriefReady

A browser-based intake reviewer for freelancers and small teams. Paste a project request and get a draft with the source, confirmed requirements, ambiguities and conflicts, missing decisions, a deliverables checklist, and client questions. Review, edit, then copy. The draft is not a contract.

## Run or deploy
Open `index.html` directly or serve this directory with a local static server, for example `python3 -m http.server 8000 --directory .`. For a public deployment, publish the files in this directory on any static host. No API key, database, or dependencies are needed. Use HTTPS for browser clipboard support; a manual keyboard-copy fallback is available.

## Test
Run `node tests/engine.test.cjs`. In the app, select **Try an example**, click **Review request**, and verify that homepage and services page are on the checklist, the conditional contact form is not, and both dates appear under conflicts. Edit one line, copy the draft, and check that the pasted text contains your edit. Test all submitted URLs from a signed-out window.

## Implementation and limitations
HTML/CSS and vanilla JavaScript. The engine checks textual scope cues and a limited set of explicit date and budget formats. It preserves the original request in the draft and links detected requirements to source excerpts. It does not call an LLM, transmit the request, or persist draft contents. Treat output as a human-reviewed draft: implied scope, uncommon date formats, and nuanced dependencies may need manual correction.

AI disclosure: ChatGPT (Dot) assisted with generating and testing the prototype and drafting submission materials.

## Public demo and repository with GitHub Pages
1. Create a public GitHub repository you own, such as `briefready`, and upload the contents of this folder to the root.
2. In **Settings → Pages**, select **Deploy from a branch**, then **main / (root)** and **Save**. Use the actual live URL shown under Pages.
3. Open the repository URL and Pages URL in a signed-out window. Run the sample with **Try an example**, edit, and copy.
4. Upload the separate Round 2 PDF to a viewable link if the form asks for a URL. Submit only verified links.
## Guided conflict resolution
After reviewing the sample, the app shows both date excerpts. Select **Confirm 27 December** and choose **Apply decisions**. The decision moves into the brief, the delivery checklist updates, and the original quote stays intact. Select **Leave unresolved** and apply to undo a decision. Applying decisions after manual text edits asks before replacing those edits.
