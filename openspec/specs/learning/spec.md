# learning Specification

## Purpose
TBD - created by archiving change stronger-final-learning. Update Purpose after archive.

## Requirements

### Requirement: Required teaching covers assessed subskills

The system SHALL teach source-aligned essential subskills inside the default studio before assessing them. Optional references SHALL NOT substitute for required teaching.

#### Scenario: An awareness level is assessed

- **WHEN** a learner reaches an awareness-set or application question
- **THEN** each required awareness level has already been explained with a concrete example in that studio

### Requirement: Decisions demand conceptual discrimination

The system SHALL use credible competing alternatives and topic-appropriate mechanisms. Topic length SHALL follow subskill demands rather than a shared stage quota.

#### Scenario: A visual goal changes

- **WHEN** the learner chooses a reframe or palette
- **THEN** the displayed composition and intended effect distinguish plausible choices without the prompt naming the answer

### Requirement: Transfer questions are separate

The system SHALL reserve two source-cited objective case forms per final concept outside routine practice, score components separately, and SHALL globally interleave one form per concept in each check.

#### Scenario: Transfer test starts

- **WHEN** the learner starts a new transfer check
- **THEN** the queue contains all18concepts using reserved case IDs and no routine practice IDs, with exposure and component results recorded

### Requirement: Review evidence remains honest

The system SHALL persist workshop mistakes and assistance, schedule returns after intervening work, and distinguish practiced status from outstanding review.

#### Scenario: A task is missed

- **WHEN** a learner gives an incorrect or assisted answer
- **THEN** the saved review item survives refresh, cannot be retried until three other task responses, and a same-item retry cannot count as an independent case pass

### Requirement: Existing progress survives revisions

The system SHALL preserve manual done marks, prior answers, positions and archived queues during migration. Stage schema changes SHALL NOT reinterpret old indexed answers as answers to a different stage.

#### Scenario: Existing learner refreshes after deployment

- **WHEN** saved progress predates the new teaching revision
- **THEN** prior evidence remains available and the learner resumes a valid stage with clear new-check status

### Requirement: No prose writing is required

The system SHALL use objective choices, picture targets, reconstruction and numeric inputs only.

#### Scenario: Learner completes every concept

- **WHEN** the default learning and transfer paths are traversed
- **THEN** no prose-writing or self-grading task is required
