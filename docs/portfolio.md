# Portfolio lab

Build one small, credible project that demonstrates how you think. These are editorial project ideas.

## An answer engine with evidence

**Fits:** applied AI, evaluation, architecture.

Use public documents. Return citations and decline unsupported questions. Compare retrieval against a simple baseline.

**Show:** a held-out question set, citation checks, error categories, latency, and cost per successful answer. Explain who checked answers and the limitations of your sample.

## A customer workflow pilot

**Fits:** forward deployed, automation, product.

Use synthetic support tickets. Classify them and draft responses with a person approving the final action. Write an intake brief, acceptance criteria, and handover guide.

**Show:** exceptions, approval boundaries, retries, and test-user feedback. Describe a simulated pilot accurately.

## An agent reliability test bench

**Fits:** evaluation, security, agent engineering.

Connect a model to mock tools locally. Test malformed inputs, tool failures, and malicious instructions in retrieved text.

**Show:** reproducible cases, expected versus observed behavior, permissions, and before/after measurements. Test only systems you own or are authorized to test.

## Publish a case study

Use the [evaluation worksheet](#answer-engine-evaluation-worksheet) for the answer-engine project's measurement section.

1. User problem and constraints.
2. Baseline and reasons for your approach.
3. Architecture and data sources.
4. Evaluation method and measured results.
5. Failures, limitations, and next steps.
6. Reproduction instructions and demo.

Use public or synthetic data and document its license. Publish measurements only after running the experiment.

## Answer-engine evaluation worksheet

Keep development questions for tuning separate from a frozen held-out set for final evaluation. Include supported and unsupported questions in each; split by document or topic where practical to avoid near duplicates. If you tune after inspecting held-out failures, disclose it and use a fresh held-out set for the next final claim.

Copy this schema, one row per question and repeat. Run the baseline and model on the same frozen documents and questions.

| Question ID / split | Question / supported? | Expected evidence or refusal | Baseline output / pass | Model output / pass | Citation correctness (baseline / model) | Latency ms (baseline / model) | Estimated cost USD (baseline / model) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ILLUSTRATION-01 / held-out | When does the fictional library open Monday? / supported | Fixture FAQ v1, Hours: 09:00 | Not run | Not run | Not scored / not scored | Not measured / not measured | Not estimated / not estimated |

This fictional row illustrates the template; it is not an experiment result. An unsupported question might ask for next year's holiday schedule when the fixture contains no schedule; its expected result is a refusal.

- **Successful supported answer:** answers every requested part correctly, with every factual claim supported by the frozen corpus and cited to a supporting passage. A missing or contradictory claim fails.
- **Correct refusal:** explicitly says the sources are insufficient for an unsupported question and invents no answer. Refusing a supported question fails.
- **Citation correctness:** all citations must resolve to evidence supporting the associated claims, and every factual answer claim needs evidence. Missing, broken, irrelevant, or contradictory citations fail. Use N/A only for a correct refusal without factual claims.
- **Scoring:** save each output, binary pass, reviewer, reason, and error category. A person checks expected evidence using the same rubric for both systems. Disclose reviewers and how disagreements were resolved.
- **Measurement:** time the same end-to-end request boundary, including retrieval and retries. Record repeats, timeouts, failures, cache policy, hardware, corpus version, model/version, prompt, retrieval settings, token usage, and dated pricing. Disclose excluded hosting/local compute costs; zero API cost does not mean zero operating cost.
- **Reporting:** report supported passes / supported questions and correct refusals / unsupported questions separately, plus overall passes / all questions. Estimated cost per successful answer is total run cost, including failures and retries, divided by passing rows; report undefined if none pass. Give latency distributions and sample sizes.

Publish the rubric, questions, raw outputs, and configuration when licensing allows. Keep development and held-out results separate. A small test set describes only that experiment and cannot establish general reliability.

## Portfolio implementation plan

### 1. Component and state example

A **component** is a reusable piece of a page. On this site, each career-guide card is effectively a component: the same card pattern can present a role title, its work, skills to practice, and a link to details. Reusing that structure makes the atlas easier to scan and keeps the role pages visually consistent.

**State** is information that can change. On the [Deep White T-shirt project](https://github.com/chaseac-cpu/is117-brand-studio-cc), selecting a size changes state: the selected size, bag contents, quantity, and displayed total can update after shopper input. The UI should show those changes, but it must also keep invalid or duplicate actions from creating a misleading order.

### 2. Review and implementation decision plan

Use AI to review existing career research and propose one decision at a time. Before requesting code:

1. Choose one goal from the role or portfolio evidence, such as whether the answer engine can decline unsupported questions.
2. Ask AI to list assumptions and missing evidence for that one goal.
3. Read and revise the suggestion against `job-research.md`, `portfolio.md`, and the employer sources.
4. Record the chosen scope, evidence, and explicit tradeoff.
5. Only then ask for a small implementation or test plan.

This is a planning step, not a claim that AI independently reviewed primary sources or made the decisions.

### Planned verification

| Check | Observer action | Observable result |
| --- | --- | --- |
| Keyboard | Tab from the page start through project links, controls, and shopping actions. Activate controls with Enter or Space. | Focus remains visible, the order is logical, and no control traps or silently changes state. |
| Phone | Inspect the portfolio and T-shirt project at approximately 390 px wide. | Links remain readable, content does not overflow horizontally, and the primary actions stay usable. |
| Private data | Review forms, browser storage, server logs, and demo-order fields. | The demo collects no real payment or personal details; synthetic names, emails, or order data are not used or logged unnecessarily. |
| Measurement | Use Playwright to repeat a realistic task and manually record or instrument the result. | Measure the time needed to complete one defined task, such as finding a role and opening its portfolio project. Report the median across a small number of planned repeats, plus the task's success and failure reasons. |

The planned measurement is **task completion time** for a defined two-step reader task. Playwright is the browser automation tool. It can repeat timing and interaction, but it cannot establish audience satisfaction or prove that a page is fully accessible. Human observations should be recorded separately.

### 3. Classmate review and revision

Ask a classmate to explain this story in their own words:

> As a hiring-manager reader, I want to find an entry-level AI role, identify the supporting project evidence, and open the relevant code so I can judge whether the work demonstrates useful engineering judgment.

Then ask the classmate to describe how they would test it, including one normal path and one failure path. Record only their actual words and result:

- **Classmate feedback:** Not yet received.
- **What was confusing or missing:** Not yet recorded.
- **Plan revision:** Keep this section linked from the portfolio planning page and update the one story/check after the classmate's walkthrough.
- **Retry:** After revising, repeat the same task and record whether the classmate completes it and what changes after a retry.

Do not fill these fields with assumed feedback or claim a reviewer has approved the plan. The revision should change this existing documentation page and include links to the before/after plan or issue if the page changes materially.

**Implemented evidence:** The [Brand Studio repository](https://github.com/chaseac-cpu/is117-brand-studio-cc) now contains reusable storefront components and changing application state. Version A uses an editable bag, while Version B sends a selected size and quantity directly to review. Both versions share the product data, identity tokens, styling guidance, and order-recovery behavior. The live <a href="https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab" target="_self">A/B project record</a> demonstrates the implementation and separates it from marketing claims.

### Implemented verification

The Brand Studio records the following checks as actual implementation evidence:

| Check | Implemented behavior | Verified result |
| --- | --- | --- |
| Keyboard and modal | Size and bag controls support keyboard activation; popup focus stays inside the dialog, Escape and close buttons restore focus and page state. | Automated popup and accessibility cases passed. This proves the checked interactions, not complete accessibility. |
| Phone layout | Both A/B layouts and the project record were rendered at a 390 px width. | Images loaded, links and controls remained usable, and no horizontal overflow was found in the AI render review. |
| Saved state | Bags and demo orders survive reload using the local SQLite API or explicit browser-storage mode on GitHub Pages. | Reload, duplicate-submit, rollback, lost-response, and order-history cases passed in the reported test run. |
| Private data | The demo uses a preset fictional shopper and requests no real payment or personal information. Browser data remains in the browser on Pages; the SQLite database is separate and local. | The implementation has no personal-account, payment, or shipping flow. Clearing browser data or deleting a database session can remove demo state. |
| Measurement and review | Playwright tested both layouts and repeated purchase/recovery cases. | The reported run passed formatting/lint, 9 server tests, and 25 Chromium cases. It also reported M × 2 as the $56 fixture total. |

This evidence should be cited precisely: a passing browser suite demonstrates only the assertions in the suite. It does not establish conversion improvement, customer demand, physical product qualities, or complete accessibility. A real classmate trial and post-trial explanation remain pending.

### Plan revision from implementation

The implementation demonstrated a more concrete reason to compare and verify the final plan:

- The portfolio plan should link to the live A/B record and source repository, not only describe the project in prose.
- It should identify **size, quantity, bag state, totals, confirmation, and order history** as changing state.
- It should show two or more test levels: server/API tests for state and database behavior, browser journeys for shopper interaction, and human observation for hesitation or comprehension.
- It should protect private data and label all shopper examples as fictional.
- It should distinguish Playwright and automated accessibility findings from human keyboard, phone, and classmate observations.
- It should use the exact implemented result rather than claim an advantage for Version A or B before an uncoached classmate trial.

The provisional portfolio evidence is therefore:

1. A deployed project with documented source code.
2. A repeatable implementation and test record.
3. Two studied layouts that hold product facts, identity, and styling copy constant.
4. Honest boundaries around no payment, no personal data, no verified product qualities, and no proven conversion result.
5. Pending human evidence: classmate task completion, hesitation, explanation, and final preference.
