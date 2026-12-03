# Required strategy teaching coverage

Scope: the seven strategy studios in Swain's revised 18-concept final list. All examples are practice cases. No claim is made about actual exam questions, exhaustive mastery, or human retention. Required explanations and worked examples appear in the studio before their independent decisions. Optional reference beats are not the coverage mechanism.

The implementation uses stable named `stageKey` values and revision 2. Answer state is keyed by that name, not by array index. Existing numeric-indexed answers are archived when upgrading from an older revision. Every graded submission emits exactly one `__attempt` with the stable stage key and the boolean result. Input, navigation, redraw, and refresh do not emit graded attempts. A correct response following feedback is still learning activity, not reserved-transfer evidence.

## Source to required action and reserved component

Reserved forms are `transfer-<concept>-a` and `transfer-<concept>-b` in the separate transfer bank. The component names below are the bank's `parts[].id`; authors of this file did not edit that bank.

| Topic and source subskill | Required named stages | Faded or independent action | Reserved case component |
| --- | --- | --- | --- |
| Funnel: two-part ad/page route and demand testing, W9S18 p57-58 | `funnel:two-pieces` | Select a destination continuing the ad promise and identify the measured customer action | `path` |
| Funnel: hero expectations, CTA 1, fulfilling benefits, surprise, use case, mission/belonging, CTA 2/reservation, W9S18 p58-69 | `funnel:hero-ask`, `funnel:benefit-surprise`, `funnel:use-mission-close` | Choose plausible page content according to the visitor question it answers | `page`, `surprise` |
| Funnel: construct and recover composition, W9S18 p58 | `funnel:assemble-new-page`, `funnel:reconstruct-framework` | Assemble actual repair-kit content, then reconstruct the section sequence from an overcomplete bank | `page` |
| Funnel: diagnose a broken transition, W13S25 p16 | `funnel:find-broken-step` | Investigate strong clicks/weak signup at the page and offer rather than merely buying more traffic | `diagnose` |
| Persona: real-user evidence, named memorable models, context/goals/needs/pain, W8S15 p17-21, p31 | `persona:evidence`, `persona:goal-pain-feature` | Distinguish supported facts from an untested claim, then choose between plausible feature priorities | `evidence`, `priority` |
| Persona: activities, motivations, aptitudes, skills, W8S15 p24 | `persona:research-lenses` | Classify four concrete interview observations, including learning capacity versus current ability | `lenses` |
| Persona: pattern grouping, distinctness, primary/secondary, W8S15 p25-29 | `persona:distinct-primary-secondary`, `persona:research-process` | Distinguish real behavioral patterns; accommodate a guest without undermining the primary organizer; reconstruct the research process | `secondary`, `lenses` |
| Persona: transfer from evidence to design, W8S15 p19, p21, p24, p31 | `persona:independent-prioritization` | Infer a tutoring feature priority from fresh observations and reject a willingness-to-pay assumption | `evidence`, `priority` |
| Hero: Campbell's departure/initiation/return and transformation, W10S20 p31-35 | `hero:broad-journey` | Identify the unfamiliar challenge between departure and transformed return | `journey` |
| Hero: StoryBrand seven jobs, customer/brand/problem roles, W10S20 p37-39 | `hero:seven-jobs-worked`, `hero:recover-framework` | Interpret role plus event labels, distinguish guide from plan, then reconstruct the framework without event examples | `story`, `casting` |
| Hero: visual action/proof, most frames on action and overcoming, synthesis of reason/emotion, W10S20 p11, p38-39, p58, p157 | `hero:proof-and-feeling`, `hero:build-new-storyboard`, `hero:repair-missing-beat` | Build a seven-frame translation story from actual scenes, handle an ingredient complication, then repair an unseen budgeting story's missing proof | `frames`, `balance`, `story` |
| Media: control, payment, independent attention and marketing mix, W11S21 p18 | `media:control-ledger`, `media:payment-ledger`, `media:creator-and-mix`, `media:independent-ledger` | Classify the same campaign at successive exposures, resolve a paid creator's independent wording, then classify a fresh three-channel ledger | `classify`, `control` |
| Media: paid targeting, small entry budget, measurable KPIs; interest versus intent, W11S21 p19-20 | `media:kpis` | Choose the report relating impressions/clicks to authentic signups and the reason for targeted paid testing | `kpi` |
| Media: RoAS and source claim above 300%, W11S21 p19 | `media:roas` | Work through revenue/spend as a percent; independently interpret a new campaign and distinguish revenue from net profit and guaranteed safety | `roas`, `interpret` |
| Funnel stages: five awareness levels and behavior evidence, W11S21 p33 | `stages:five-people` | Distinguish solution familiarity, product familiarity, and knowing/trusting the product from concrete people | `awareness` |
| Funnel stages: attention/trust/action with fitting content, W11S21 p34, p36, p38 | `stages:attention`, `stages:trust`, `stages:action` | Choose a linked goal and message from the person's actual uncertainty or readiness; feedback follows the full decision | `cold`, `ready`, `middle` |
| Funnel stages: exact overlapping awareness sets, W11S21 p34, p36, p38 | `stages:overlap` | Read the required mapping, then explain why two Product Aware people may need different messages | `overlap` |
| Funnel stages: application without the chart, W11S21 p33-38 | `stages:independent-repair-case`, `stages:independent-course-case` | Choose awareness, goal, and message for an unfamiliar tool buyer or ready course visitor without a displayed mapping | `awareness`, `middle`, `cold`, `ready` |
| Audiences: Core/Custom/Lookalike mechanisms and use cases, W11S22 p21-24 | `audiences:three-mechanisms`, `audiences:same-data-different-goals` | Keep email data constant while choosing existing people versus new similar people; no answer group is highlighted | `new`, `retarget` |
| Audiences: persona filters, essential demographics, 2-3 interests, excessive narrowing, geography, W11S22 p22, p40-44 | `audiences:construct-core` | Construct an unordered filter set from researched traits and service availability, rejecting unsupported restrictions | `path` |
| Audiences: roughly 500k-3m, Defined meter, broad/specific delivery tradeoff, W11S22 p42, p44 | `audiences:size-and-delivery` | Compare concrete reach estimates while preserving relevance, instead of choosing maximum size or specificity | `tradeoff` |
| Audiences: 1-10% Lookalike precision/reach, start 1-2%, W11S22 p24 | `audiences:lookalike-tradeoff` | Choose a close-match-first plan and interpret what broadening changes | `expand` |
| Audiences: retarget, exclude, seed; updated privacy-compliant data; Custom conversion tendency, W11S22 p23, p44 | `audiences:data-exclusions` | Apply a list as an exclusion for an acquisition goal and identify whose response the test measures | `retarget`, `new` |
| Zero budget: unpaid content/social/community/creator routes, W12S24 p18-19 | `zero:constraints` | Choose a useful distribution action under explicit money, time, and community rules | `plan` |
| Zero budget: Dream 100, relevant 10k-50k engaged creators, relationships before ask, W12S24 p20 | `zero:creator-fit`, `zero:dream-process` | Compare creator fit, relationship, and required fee; construct the relationship-first sequence | `relationship`, `plan` |
| Zero budget: Trojan Horse feature/interview, W12S24 p20 | `zero:trojan-content` | Make a useful deliverable invitation without promising or assuming a share | `method` |
| Zero budget: Bitly versus UTM source/medium/campaign, analytics, source-specific links, W13S25 p15 | `zero:bitly-utm` | Choose a simple click comparison and construct coherent UTM field assignments | `track` |
| Zero budget: relevant visits/authentic emails, source interpretation, W12S24 p14, p19-20, p24; W13S25 p13, p15 | `zero:attribution` | Read source evidence and distinguish genuine actions from raw volume; preserve attribution for another test | `interpret`, `track` |

| Zero budget: fresh time/rule transfer, W12S24 p19-20; W13S25 p13, p15 | `zero:independent-plant-case` | Choose between two useful unpaid plans under a new 45-minute deadline and tomorrow-only moderation; select actual source-linked visits and signups without a worked reminder | `plan`, `track`, `interpret` |

## Prerequisite and claim boundaries

- CTR/CVR arithmetic and full benchmark reconstruction remain the dedicated metric studios' job. The zero-budget reserved component that compares source CVRs follows the full 18-topic course and depends on those required metric studios; zero-budget teaching itself establishes source counts and genuine actions first.
- RoAS is included because Swain directly uses it as the rationale for paid validation under the listed media topic. This is not an additional finance unit. His investor-risk claim is explicitly attributed and bounded; no universal risk-free or profit guarantee is taught.
- The source's 70% story-recall claim is attributed as a slide claim. Vogler's twelve-stage adaptation is introduced as context, not an additional forced stage-memorization task.
- ClarityBridge's source example uses 42 leads and 149 clicks. The erroneous printed CTR on that case slide is not taught. Correct CVR arithmetic is covered by the metric studio.
- A fee-required creator deal is paid; an influencer collaboration belongs to the zero-budget plan only when unpaid. Follower count never substitutes for visits or authentic signups.

## Why the studio lengths differ

Funnel has seven parts because page purposes, a broken transition, concrete assembly, and structure recovery are distinct actions. Persona has six because research evidence/lenses, prioritization, persona relationships, transfer, and process recovery differ. Hero has six because broad transformation, casting, visual proof, scene construction, repair, and framework recovery differ. Media has six because control, payment chains, sponsorship ambiguity, KPIs, RoAS, and a fresh ledger differ. Funnel stages have seven because five awareness definitions precede three goal/content cases, overlap, and two chart-free applications. Audiences have six because mechanisms, goal-dependent data use, filter construction, reach, Lookalike size, and exclusions differ. Zero budget has seven because constraints, creator selection, relationship process, invitation, tracking mechanics, evidence interpretation, and a fresh time/approval-limited case differ.

Automated browser checks establish state and interaction behavior only. They do not establish that a human retained or transferred the concepts.

## Fading and constructive repairs

The independent framework, fresh-case, page assembly, and storyboard assembly stages omit worked-example scaffolds; earlier teaching remains reachable with Previous part. `funnel:assemble-new-page` renders selected content as an actual miniature page with hero art, signup block, benefits, capability diagram, use scene, mission, and reservation. `hero:build-new-storyboard` renders selected scenes as authored action thumbnails rather than only sorting role labels. `audiences:construct-core` recomputes a fictional reach estimate from the selected filters; it is explicitly a teaching model rather than a live platform forecast. `zero:independent-plant-case` contrasts two credible unpaid plans under a new 45-minute and approval-timing constraint without a worked-answer reminder.
