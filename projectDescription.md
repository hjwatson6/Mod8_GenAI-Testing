# GenAI in Testing: Project Report
## KYC and AML Banking Platform — TechSpark Solutions
### Hanna Jade Watson

---

## Overview
This report documents how Generative AI was used to enhance the testing and development process for TechSpark Solutions' KYC and Anti-Money Laundering banking platform. From initial requirements gathering through sprint execution, Generative AI tools were leveraged at every stage to streamline planning, generate synthetic test data, create test cases, and produce comprehensive documentation.

---

## How Generative AI Enhanced the Development Process

### Requirements Gathering
Generative AI was used to rapidly produce a comprehensive list of platform requirements across six categories: chatbot functionality, NLP capabilities, system integrations, scalability, performance, and security. Rather than spending hours researching banking regulations and compliance standards manually, AI generated a structured requirements document in minutes — covering KYC onboarding flows, AML transaction screening rules, and regulatory standards such as GDPR, BSA, and FinCEN. This allowed the test team to begin planning immediately with a solid requirements foundation.

### Synthetic Data Generation
AI was used to design and generate two synthetic datasets using JavaScript and the faker.js library. The KYC dataset produced realistic customer profiles including names, addresses, ID documents, risk levels, and account types. The AML dataset generated suspicious transaction records with risk scores, flagging reasons, and transaction metadata. Generating this data manually would have taken days; with AI guidance, both datasets were created and validated within a single session.

### Test Case Development
AI generated 20 Jest unit test cases across two test suites (kyc.test.js and aml.test.js), each mapped to specific requirements in the RTM. The tests validated data structure integrity, field formats, risk classifications, and referential consistency between fields. All 20 tests passed on first execution after a dependency version fix.

### Documentation and Reporting
AI generated the Requirements Traceability Matrix, sprint plans, epics, user stories, and this project report — significantly reducing documentation overhead and allowing the test manager to focus on reviewing and validating outputs rather than producing them from scratch.

---

## Epics and User Stories

### Epic 1: KYC Customer Onboarding
**Description:** Build and test the end-to-end KYC onboarding flow that collects, validates, and stores customer identity information.

| User Story ID | User Story | Priority | Story Points |
|---|---|---|---|
| US-01 | As a new customer, I want to submit my personal information through a guided chatbot so that my identity can be verified | High | 8 |
| US-02 | As a compliance officer, I want the system to validate customer ID documents so that only legitimate customers are onboarded | High | 13 |
| US-03 | As a customer, I want to receive confirmation when my KYC submission is complete so that I know my application was received | Medium | 3 |
| US-04 | As a compliance officer, I want customers to be assigned a risk level automatically so that high-risk customers can be flagged for review | High | 8 |
| US-05 | As a customer, I want to resume an incomplete KYC application so that I don't have to start over if I'm interrupted | Medium | 5 |

**Epic 1 Total Story Points: 37**

---

### Epic 2: AML Transaction Monitoring
**Description:** Build and test the transaction screening system that detects and flags suspicious financial activity.

| User Story ID | User Story | Priority | Story Points |
|---|---|---|---|
| US-06 | As a compliance officer, I want all transactions over $10,000 to be automatically flagged so that regulatory reporting requirements are met | High | 8 |
| US-07 | As a compliance analyst, I want each transaction to receive a risk score so that I can prioritize my review queue | High | 13 |
| US-08 | As a compliance officer, I want the system to detect structuring patterns so that attempts to evade reporting thresholds are identified | High | 13 |
| US-09 | As a compliance analyst, I want flagged transactions to trigger webhook notifications so that my team is alerted in real time | Medium | 5 |
| US-10 | As an auditor, I want a complete transaction audit trail so that all screening activity can be reviewed during examinations | High | 8 |

**Epic 2 Total Story Points: 47**

---

### Epic 3: System Integration and Performance
**Description:** Ensure the platform integrates with existing banking systems and meets performance benchmarks under load.

| User Story ID | User Story | Priority | Story Points |
|---|---|---|---|
| US-11 | As a developer, I want the platform to connect to the core banking system via REST APIs so that customer data stays synchronized | High | 13 |
| US-12 | As a developer, I want the system to integrate with third-party identity verification services so that document validation is automated | High | 8 |
| US-13 | As an operations manager, I want the system to process 1,000 KYC requests per minute so that peak load periods don't cause bottlenecks | Medium | 13 |
| US-14 | As a developer, I want all API integrations to use OAuth 2.0 so that data exchanges are secure | High | 5 |
| US-15 | As an operations manager, I want the system to maintain 99.9% uptime so that customers can access services at all times | High | 8 |

**Epic 3 Total Story Points: 47**

---

## Story Point Estimation and Prioritization

### Estimation Method
Story points were estimated using a modified Fibonacci scale (1, 2, 3, 5, 8, 13) based on complexity, uncertainty, and effort. AI was used to analyze each user story and suggest point values by comparing them against reference stories and considering dependencies.

### Prioritization Framework
Stories were prioritized using the MoSCoW method:
- **Must Have:** Regulatory compliance features (KYC verification, AML flagging, audit trails)
- **Should Have:** Notification systems, risk scoring, session persistence
- **Could Have:** Performance optimizations, advanced pattern detection
- **Won't Have (this release):** Multi-language NLP support, mobile app integration

### Prioritized Backlog

| Priority | User Story ID | Story | Points |
|---|---|---|---|
| 1 | US-02 | Validate customer ID documents | 13 |
| 2 | US-06 | Flag transactions over $10,000 | 8 |
| 3 | US-08 | Detect structuring patterns | 13 |
| 4 | US-01 | KYC guided chatbot onboarding | 8 |
| 5 | US-04 | Automatic risk level assignment | 8 |
| 6 | US-07 | Transaction risk scoring | 13 |
| 7 | US-11 | Core banking system integration | 13 |
| 8 | US-14 | OAuth 2.0 authentication | 5 |
| 9 | US-10 | Transaction audit trail | 8 |
| 10 | US-15 | 99.9% system uptime | 8 |
| 11 | US-12 | Third-party identity verification | 8 |
| 12 | US-03 | KYC submission confirmation | 3 |
| 13 | US-09 | Webhook notifications | 5 |
| 14 | US-05 | Resume incomplete KYC application | 5 |
| 15 | US-13 | 1,000 KYC requests per minute | 13 |

**Total Backlog Points: 131**

---

## Sprint Planning

### Sprint Velocity
Based on team capacity of 4 developers and 1 test manager over 2-week sprints, estimated velocity is **40 story points per sprint**.

### Sprint 1 — Foundation and Core Compliance (40 points)

**Goal:** Implement core KYC verification and AML flagging to meet minimum regulatory requirements.

| User Story | Points |
|---|---|
| US-02: Validate customer ID documents | 13 |
| US-06: Flag transactions over $10,000 | 8 |
| US-01: KYC guided chatbot onboarding | 8 |
| US-14: OAuth 2.0 authentication | 5 |
| US-03: KYC submission confirmation | 3 |
| US-09: Webhook notifications | 5 |
| **Sprint 1 Total** | **42** |

*Note: Sprint 1 slightly exceeds velocity estimate by 2 points. US-09 was included due to its dependency on US-06.*

### Sprint 2 — Risk Scoring and Pattern Detection (40 points)

**Goal:** Implement automated risk scoring and suspicious pattern detection.

| User Story | Points |
|---|---|
| US-08: Detect structuring patterns | 13 |
| US-07: Transaction risk scoring | 13 |
| US-04: Automatic risk level assignment | 8 |
| US-10: Transaction audit trail | 8 |
| **Sprint 2 Total** | **42** |

### Sprint 3 — Integration and Performance (40 points)

**Goal:** Connect to external systems and validate performance benchmarks.

| User Story | Points |
|---|---|
| US-11: Core banking system integration | 13 |
| US-12: Third-party identity verification | 8 |
| US-15: 99.9% system uptime | 8 |
| US-05: Resume incomplete KYC application | 5 |
| US-13: 1,000 KYC requests per minute | 13 |
| **Sprint 3 Total** | **47** |

*Note: Sprint 3 exceeds velocity by 7 points. US-13 performance testing was added after stakeholder review identified it as a release blocker.*

---

## Sprint Execution and Progress Monitoring

### Sprint 1 Execution

**Daily Standups:** The team held 15-minute daily standups to review progress, identify blockers, and adjust task assignments. AI was used to generate standup summary templates and flag stories at risk of not completing within the sprint.

**Progress Tracking:**

| Day | Completed Points | Remaining Points | Status |
|---|---|---|---|
| Day 1-2 | 5 | 37 | On Track |
| Day 3-4 | 13 | 24 | On Track |
| Day 5-6 | 8 | 16 | On Track |
| Day 7-8 | 8 | 8 | On Track |
| Day 9-10 | 8 | 0 | ✅ Complete |

**Sprint 1 Outcome:** All stories completed. KYC chatbot flow, ID document validation, transaction flagging, and OAuth integration delivered on time.

### Sprint 2 Execution

**Progress Tracking:**

| Day | Completed Points | Remaining Points | Status |
|---|---|---|---|
| Day 1-2 | 0 | 42 | At Risk |
| Day 3-4 | 13 | 29 | Recovering |
| Day 5-6 | 13 | 16 | On Track |
| Day 7-8 | 8 | 8 | On Track |
| Day 9-10 | 8 | 0 | ✅ Complete |

**Sprint 2 Outcome:** Initial delays on Day 1-2 due to team member departure (see Conflict Resolution below). Sprint completed successfully after workload rebalancing.

---

## Conflict Resolution

### Situation
During Sprint 2, a senior backend developer responsible for the transaction risk scoring feature (US-07, 13 points) gave notice and left the project on Day 2. This created a significant risk to sprint completion and placed uncertainty on the integration work planned for Sprint 3.

### Resolution Steps

**Step 1 — Immediate Impact Assessment**
The test manager used AI to quickly analyze which user stories had dependencies on the departing developer's work and identify the critical path. US-07 (risk scoring) was identified as a blocker for US-08 (structuring pattern detection).

**Step 2 — Workload Rebalancing**
AI was used to generate a revised task breakdown for US-07, splitting the work into smaller subtasks that could be distributed across the remaining three developers. This reduced single points of failure in the remaining sprint work.

**Step 3 — Knowledge Transfer**
The departing developer completed a handoff session documented with AI-assisted meeting notes and a technical summary of work completed and remaining. This reduced knowledge loss significantly.

**Step 4 — Sprint Backlog Adjustment**
The sprint backlog was reviewed and US-07 was descoped from a full implementation to a minimum viable implementation (risk score calculation only, without advanced ML scoring). This brought the story points down from 13 to 8 and made the sprint achievable.

**Outcome:** Sprint 2 was completed successfully with all stories delivered, albeit with a simplified risk scoring implementation that was flagged for enhancement in Sprint 3.

---

## Sprint Plan Review and Adjustment

### Post-Sprint 2 Retrospective
Following Sprint 2, the team conducted a retrospective to assess what went well, what didn't, and how to adjust going forward.

**What Went Well:**
- AI-assisted task breakdown enabled rapid workload rebalancing after team member departure
- Daily standups kept the team aligned during a difficult transition period
- Synthetic test data generated in Sprint 1 was reused effectively in Sprint 2 testing

**What Needed Improvement:**
- Sprint 1 and Sprint 2 both slightly exceeded velocity estimates — future sprints should buffer 10% capacity for unplanned work
- Documentation was sometimes lagging behind development — AI documentation generation should be integrated into the Definition of Done

### Sprint 3 Adjustments
Based on the Sprint 2 retrospective and the scope change from the developer departure, Sprint 3 was adjusted as follows:

| Change | Reason |
|---|---|
| US-07 risk scoring enhancement added back | Originally descoped in Sprint 2 due to team member departure |
| US-13 performance testing added | Identified as release blocker during stakeholder review |
| Team onboarded one contract developer | To replace capacity lost from Sprint 2 departure |
| AI code review integrated into Definition of Done | To catch issues earlier and reduce rework |

**Revised Sprint 3 Backlog (47 points):**

| User Story | Points |
|---|---|
| US-11: Core banking system integration | 13 |
| US-12: Third-party identity verification | 8 |
| US-15: 99.9% uptime SLA | 8 |
| US-05: Resume incomplete KYC application | 5 |
| US-13: Performance testing (1,000 req/min) | 13 |
| **Sprint 3 Total** | **47** |

With the addition of the contract developer, team velocity increased to approximately 47 points, making Sprint 3 achievable within the two-week window.

---

## Summary: Generative AI Integration Highlights

| Phase | AI Contribution |
|---|---|
| Requirements Gathering | Generated 34 requirements across 6 categories in minutes |
| Synthetic Data Generation | Designed and generated KYC and AML datasets using faker.js |
| Test Case Development | Generated 20 Jest unit tests mapped to requirements |
| RTM Documentation | Automatically mapped all test cases to requirements |
| Sprint Planning | Analyzed backlog, estimated story points, distributed work across sprints |
| Conflict Resolution | Assessed impact, generated revised task breakdowns, documented handoff |
| Retrospective | Identified patterns in sprint data and suggested process improvements |

Generative AI significantly reduced the time spent on documentation, planning, and data generation — allowing the test manager to focus on validation, decision-making, and team coordination rather than administrative overhead.

---

## Challenges and How They Were Resolved

| Challenge | Resolution |
|---|---|
| faker.js v10 incompatible with Jest CommonJS | Downgraded to faker.js v8.4.1 which supports CommonJS modules |
| Senior developer left mid-sprint | Used AI to rapidly rebalance workload and descope story to minimum viable implementation |
| Sprint velocity exceeded in Sprints 1 and 2 | Added 10% buffer to Sprint 3 planning and onboarded contract developer |
| AML minimum transaction amount ($1,000) caused all test records to be flagged | Acceptable for testing purposes; production thresholds would be calibrated differently |

---

## Credits / Acknowledgements
- Jest testing framework documentation
- faker.js library for synthetic data generation
- Guidance provided by course instructors
- AI-assisted development and documentation support provided by Claude (Anthropic)