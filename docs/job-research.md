# Job research worksheet

## Research review index

Updated November 10, 2026. This is the existing public research record for the portfolio Research stage. Submission is due November 12, 2026 at 8:30 a.m. Eastern in Canvas.

- [Question and audience](#question-and-audience)
- [Original sources and observations](#two-employer-source-check)
- [Assumptions, alternatives and proposed decision](#alternatives-and-proposed-decision)
- [User story and planned check](#next-story-and-check)
- [Peer feedback and retry record](#peer-review-record)
- [Repository and existing issues](https://github.com/chaseac-cpu/ai-career-atlas/issues)

### Question and audience

What portfolio evidence could help a student demonstrate applied AI engineering work, and how does a new-graduate description differ from a mid-level description? The proposed audience is students choosing a small learning project. Their need for a compact source-to-project explanation is a hypothesis awaiting a peer walkthrough.

### Two-employer source check

Both original descriptions were opened and read on November 10, 2026 before drafting the proposal below. These are public professional findings. Complete the two role cards and personal reflection privately in Canvas.

| Source | Observed employer evidence | Deadline and availability observed November 10 |
| --- | --- | --- |
| [NewsBreak — Applied AI Engineer, Advertising Agents (New Grad), posting 4700278006](https://job-boards.greenhouse.io/newsbreak/jobs/4700278006) | Responsibilities include account diagnosis, auditable recommendations, dry-run safeguards and evaluation. Minimum qualifications request a related bachelor's/master's completed recently or within six months, software fundamentals and introductory agent/API skills. No professional experience required. The form asks about U.S. authorization without sponsorship and five-day onsite work in Mountain View. | Deadline not stated. Description and application form visible. Hiring availability unconfirmed. |
| [BPD — AI Engineer, posting 5386839008](https://job-boards.greenhouse.io/bpd/jobs/5386839008) | Mid-level, 2–4 years building production software. Tasks include natural-language analytics, retrieval, evaluation and access controls. Required skills include Python, SQL and AWS. Healthcare experience is preferred. Boca Raton/Nashville preferred or remote, with in-person gatherings described. Sponsorship policy is unresolved by the form's sponsorship question. | Deadline not stated. Description and application form visible. Hiring availability unconfirmed. |

For a repeat check, inspect NewsBreak's Responsibilities, Minimum Qualifications and application questions, and BPD's Responsibilities, Essentials and location text. Record changes with a new date. The six-month graduation wording is relative to the posting and needs employer clarification. Public requirements do not establish any individual's eligibility.

### Alternatives and proposed decision

**Finding F1.** Both descriptions include evaluation work, while their career-stage requirements differ. This supports practicing measurable behavior in a portfolio example. It does not establish a market-wide hiring trend. See the two original sources above.

**Assumptions.** A synthetic demonstration may help a reviewer understand the student's reasoning. We have not interviewed a recruiter or tested whether this evidence improves hiring outcomes. Two selected descriptions cannot establish demand.

| Alternative | Fit to the observed work | Tradeoff |
| --- | --- | --- |
| A. Synthetic account-diagnosis prototype with a dry-run preview and evaluation log | Directly connects to NewsBreak's account and reliability tasks | Requires learning advertising metrics and defining expected outputs |
| B. Synthetic text-to-SQL prototype with access checks | Connects to BPD's analytics and governance tasks | Adds database and authorization complexity and cannot demonstrate the required production experience by itself |

**Proposed decision D1.** Start the portfolio Plan with A, subject to student interest and peer review. Its bounded preview-and-check workflow offers a focused first experiment. This is an editorial scope choice. A stronger interest in data systems or feedback that account metrics obscure the demonstration would justify choosing B. This proposal follows today's source inspection. Implementation and performance measurements are future work.

### Next story and check

**Story S1.** As a reviewer, I want to inspect a synthetic account recommendation and its supporting inputs so I can judge whether the proposed action follows the evidence.

**Proposed feature.** An input summary, recommendation preview, dry-run indicator and evaluation log. Connect this plan to the [portfolio reliability project](./portfolio.md#an-agent-reliability-test-bench) and [evaluation worksheet](./portfolio.md#answer-engine-evaluation-worksheet), adapting the expected outputs to account recommendations.

**Planned acceptance check C1 — not run.** Freeze synthetic fixtures for normal input, missing data and an invalid proposed action. Specify expected recommendations or refusals before implementation. Run a simple rule baseline and the prototype on the same fixtures. Save expected and actual outputs, pass/fail reasons and configuration. Check that the preview makes no external change, missing evidence produces a refusal, and invalid actions are rejected. Have a peer repeat the same cases after any fix. No prototype result or performance improvement is claimed here.

**Reviewer walkthrough — pending.** Please open one original employer source above, locate the responsibility supporting F1, and trace F1 → D1 → S1 → C1. Explain which step is supported, which is an assumption, and where the navigation or reasoning breaks. Record your observation in the existing relevant issue. Retry the same task after a linked change.

### Peer-review record

The existing GitHub issues remain the feedback record. The entries below summarize feedback and current documentation responses. A response already appearing in a file does not establish successful verification or reviewer approval.

| Feedback | Decision and linked documentation response | Verification and reviewer retry |
| --- | --- | --- |
| [#1 Beginner-friendly examples](https://github.com/chaseac-cpu/ai-career-atlas/issues/1) | Support a beginner route through the [getting-started hub](./opportunities/getting-started.md). | Peer task and observed result pending. |
| [#2 Traceable title citations](https://github.com/chaseac-cpu/ai-career-atlas/issues/2) | Use specific postings and disclose missing provenance in [sources](./sources.md). | Full title-source audit and reviewer retry pending. |
| [#3 Job-to-skill evidence matrix](https://github.com/chaseac-cpu/ai-career-atlas/issues/3) | Keep the [worked comparison](#worked-application-and-agent-comparison), separating requirements, preferences and editorial advice. | Two sources rechecked above. Scale source recheck and reviewer retry pending. |
| [#4 Reproducible evaluation template](https://github.com/chaseac-cpu/ai-career-atlas/issues/4) | Use the [evaluation worksheet](./portfolio.md#answer-engine-evaluation-worksheet) with illustrative results labeled. | Experiment execution and reviewer retry pending. |
| [#5 Search and selection provenance](https://github.com/chaseac-cpu/ai-career-atlas/issues/5) | Disclose reconstructed history and coverage limits in the [selection log](./sources.md#search-and-selection-log). | Historical queries remain unavailable. Reviewer retry pending. |

For each resolved issue, record the reviewer's actual feedback and date, the author's decision and rationale, a linked documentation/code diff or commit, verification steps with observed results, and the reviewer's dated retry result before closing. If the retry fails, revise and repeat. If declining feedback, explain the decision in the issue. No reviewer retry has been recorded in this update.

### Private Canvas completion

Paste two completed role cards and about 250–350 words of reflection privately into Canvas. Use the activity linked in the assignment. Check each source/date, eligibility requirements, actual tasks, deadline wording or “not stated,” and availability. Include your interest, two course connections, two gaps, a one-week next step and named AI help. Your own circumstances and interests must supply the personal content.

In class, discuss one interest and one gap with a classmate and record participation honestly. The assignment retains the Complete, Thoughtful, Checked and Understood rubric, 25 points each. The course guide retains the November 5 research-round requirement of 3–5 constructive issues per classmate, per individual T-shirt and career/portfolio project. This page adds no issue quota. Optional audio needs a transcript.

**AI assistance.** Codex helped inspect the existing record, compare the two employer pages and draft this documentation on November 10, 2026. The source checks above use the original descriptions. Student source confirmation, personal reflection, class discussion and peer retry remain pending.

The workflow follows the [course research-to-features and review guide](https://kaw393939.github.io/is117-demo-days/process/research-to-features.html#research-review), read November 10, 2026.

## Reusable opportunity worksheet

Copy this for each opportunity and verify the original posting before applying.

| Field | Your notes |
| --- | --- |
| Employer and exact title | |
| Original URL and date checked | |
| Location, remote policy, work authorization | |
| Team and reporting line | |
| Main responsibilities | |
| Required versus preferred skills | |
| Exact employer level versus our interpretation | |
| Enrollment, graduation window, return-to-school rule | |
| Prior internship or professional experience required? | |
| Application page visible, closed, redirected, or unknown | |
| Conflicting wording to ask the recruiter about | |
| Seniority and experience | |
| Travel or on-call expectations | |
| Compensation, currency, location, source | |
| Evidence from your projects | |
| Gaps to investigate | |

## Compare a sample

### Worked application and agent comparison

These three existing examples were checked November 5, 2026. The skill paraphrases below follow the recorded required/preferred fields in the [directory data](https://github.com/chaseac-cpu/ai-career-atlas/blob/main/docs/data/jobs.json); inspect the linked employer description for exact wording and changes. The stage and experience differences matter: this is not one promotion ladder.

| Employer posting | Career stage / experience | Required or requested skills in the recorded sample | Preferred skills in the recorded sample | Editorial portfolio response |
| --- | --- | --- | --- | --- |
| [NewsBreak: Applied AI Engineer, Advertising Agents (New Grad)](https://job-boards.greenhouse.io/newsbreak/jobs/4700278006) | New graduate; explicitly no professional experience required; relevant degree/graduation gate | Software fundamentals; foundational LLM, retrieval and tool-use knowledge; structured outputs and APIs | Internships, research, advertising metrics, agent projects | Build a synthetic account-diagnosis agent with structured output, a dry-run mode, and a small evaluation set. |
| [BPD: AI Engineer](https://job-boards.greenhouse.io/bpd/jobs/5386839008) | Explicit mid-level; 2–4 years; production software background | Python, SQL, AWS, agent frameworks, retrieval, deployment, privacy awareness | Healthcare/regulated data, LLMOps, analytics or BI | Build a synthetic text-to-SQL tool with access checks and tests for unsupported queries. |
| [Scale AI: Senior Frontier Agents Engineer (Applied AI)](https://job-boards.greenhouse.io/scaleai/jobs/4720478005) | Senior; 5+ relevant engineering years; production LLM systems | Python, modern AI tooling, ML fundamentals, quantitative evaluation, customer communication | Production agents, retrieval/memory, cloud, workshops, model adaptation | Present an agent case study with ablations, failure analysis, deployment constraints, and a stakeholder walkthrough. |

Software foundations, integration, and measurement provide useful practice themes across these examples, but each employer asks for different depth. A preferred production-agent background is not interchangeable with a required years-of-experience gate. The portfolio column is our advice, not an employer requirement or proof of eligibility. These three purposively selected postings cannot measure market-wide skill frequency or demand. See the [selection limits](./sources.md#search-and-selection-log) and [career-stage rules](./opportunities/levels.md#our-classification-rules).

For the current IS117 Portfolio Research submission, compare two original employer descriptions. For optional broader exploration later, count repeated requirements and preserve title variants while avoiding market-wide conclusions from a small sample.

Use the [real examples](./opportunities/index.md) as a model for recording details. Preserve both parts of an alternative such as “bachelor's plus experience OR master's.” Record total engineering years separately from years in AI. A visible application page alone does not establish that interviews are still being offered.

For compensation, preserve location, currency, level, base versus total compensation, and date. This guide does not publish salary rankings because its research does not support them.
