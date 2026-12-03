# CTR and CVR required coverage

Owner: `src/studio-metrics.js`, revision 2. All campaign reports and email records are hypothetical practice cases. Course claims remain attributed to the lecture slides. No prose answers or self-grading are required.

## Source to required action

| Source/subskill | Required named stage | Independent reconstruction | Reserved-case component to verify |
| --- | --- | --- | --- |
| W11S22 p25, p28: define success before launch | `target-plan`: choose an experiment plan aligned with interest or intent | `independent-campaign`: choose the measure and compare the result with the stated prelaunch target | Measure selection and target interpretation |
| W13S25 p11: clicks relative to impressions | `trace-action`, `read-report`: follow ad displays to clicks and aggregate the daily report | CTR case: select ad link clicks among reach, impressions, visits, and signup counts; enter 80, not 76 | CTR numerator/event selection |
| W13S25 p11: denominator and percentage | `build-fraction`, `calculate-rate`: construct the fraction before calculating 3% | CTR case: select impressions and reconstruct 80 / 10,000 x 100 = 0.8% | CTR denominator and arithmetic |
| W13S25 p12: CTR benchmark tiers | `benchmark-result`: classify 3%, compare against the 2% target | CTR case: 0.8% is Needs revision and below target | CTR benchmark and interpretation |
| W13S25 p13: authentic email goal, page arrivals | `read-report`, `build-fraction`: explain duplicates, invalid addresses, and internal tests; select authentic signup group | CVR case: inspect eight individual email records, keep one usable public-signup record per address, select one valid record for each of the two unique addresses | CVR authentic-event selection and record cleaning |
| W13S25 p13: conversion denominator and percentage | `trace-action`, `calculate-rate`: use the page opportunity set; calculate 28 / 140 = 20% | CVR case: choose page visits, not reach/impressions/link activations; reconstruct 2 / 25 x 100 = 8% | CVR denominator and arithmetic |
| W13S25 p14: CVR course validation threshold | `target-plan`, `benchmark-result`: set 20%, identify the High course band | CVR case: 8% is Needs revision, below the 20% target | CVR benchmark, target, and claim limits |
| W13S25 p16: read the pair, isolate a useful next test | `choose-intervention`: strong CTR + weak CVR points to page/offer; weak CTR + strong CVR points to creative/audience | Fresh CTR case: weak 0.8% ad with 25% page intent; fresh CVR case: weak 8% page with 3% ad interest. Choose different interventions | Paired diagnosis and controlled next action |

The current transfer-bank authors own the reserved component IDs. This matrix states the skills those cases must sample; it does not falsely claim those external tasks have already been verified against this revision.

## Worked to independent progression

The worked report exposes counts, then lets the learner construct the transition, fraction, percentage, course interpretation, and next test. The fresh case does not label its fields with the correct metric/count type. It includes competing reach, impressions, ad link clicks, page visits, signup rows, and authentic emails. The learner selects the relevant sources, supplies their counts, computes the rate, benchmarks it, compares with a target, and chooses a controlled intervention. Feedback is withheld until every part is entered. Component outcomes are recorded separately.

The CVR fresh case supplies raw email records rather than an already-cleaned genuine-email total. Two repeated copies, two internal tests, and two invalid addresses must not add leads, leaving two unique usable public signups. Either copy of a repeated valid address may represent that address, but selecting both copies is rejected. The fixture explicitly assumes its public signups came from the target audience. Record cleaning is a concrete application of the slide's authentic-email condition, not a separate claim that the professor supplied these exact exclusion categories.

CTR's fresh report has 80 link activations and 76 recorded page arrivals. CVR's fresh report has 30 link activations and 25 recorded page arrivals. The lecture uses clicks as the page-arrival proxy; the hypothetical raw reports explicitly distinguish link activation from arrival so the learner must measure the stated transition. No extra platform rule about which click event a real account reports is asserted.

## Benchmark convention

Printed CTR bands are under 1%, 1-1.9%, 2-2.9%, and 3%+. Printed CVR bands are 0-10%, 11-19%, and 20%+. The supplied material does not establish a rounding convention for intervening fractional values. Required cases use 3%, 0.8%, 20%, 25%, 10%, or 8%, so every classification is unambiguous. The studio states that gap values are not assigned an invented professor rule. Course validation is a signup-intent signal, not a universal business guarantee.

## Persistence and response evidence

Named keys are `target-plan`, `trace-action`, `read-report`, `build-fraction`, `calculate-rate`, `benchmark-result`, `choose-intervention`, and `independent-campaign`. Revision 2 resolves a valid saved `stageKey` before an index. Old indexes map to their earlier named stage; old answer values cannot become answers to a revised stage. The parent archives legacy studios before this module receives them.

Every graded submission sends `__attempt: {key, ok, components}` with a stable `ctr:<stageKey>` or `cvr:<stageKey>` key. Component skill IDs distinguish event choice, opportunity set, arithmetic, benchmark, target, record cleaning, and intervention. Incomplete forms do not create graded responses. Control changes save immediately and invalidate a previously passed submission. Refresh retains the named stage, answers, and displayed feedback. No completion percentage is presented as evidence of human retention or an exam score.
