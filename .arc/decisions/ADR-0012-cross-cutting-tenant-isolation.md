---
id: ADR-0012
category: cross_cutting
title: 'Cross-cutting: Tenant isolation'
status: accepted
superseded_by: null
component_id: null
rule: Every document carries an organisation ID, and the Defect API scopes every read
  and write to the caller's organisation.
decision: All organisations share the same MongoDB collections; every document carries
  an organisation ID and every query the Defect API runs is filtered by the caller's
  organisation.
evidence:
- type: human
  ref: 'Accepted: Shared collections with an organisation ID on every document'
  by: the project owner
  date: '2026-12-21'
basis: stated
rationale: Shared collections keep operations simple at up to 50,000 users. Isolation
  depends on the API's filtering, so it must be enforced centrally and tested.
contested: true
alternatives:
- option: One database per organisation
  why_not: More operational overhead than the scale needs.
- option: A separate cluster per organisation
  why_not: Cost and operations too high for this scale.
consequences:
- Cross-organisation leaks are prevented only by query scoping, so integration tests
  must cover it.
- Per-organisation data export or deletion needs filtered queries.
enforcement:
  mode: judge
  how: Reviewers check that repository queries include the organisation filter; integration
    tests assert cross-tenant access is denied.
draft_key: cross_cutting_concerns|tenant isolation
---

## Context

Shared collections keep operations simple at up to 50,000 users. Isolation depends on the API's filtering, so it must be enforced centrally and tested.

Grounded in the person's words ("Accepted: Shared collections with an organisation ID on every document").

## Decision

**Rule.** Every document carries an organisation ID, and the Defect API scopes every read and write to the caller's organisation.

All organisations share the same MongoDB collections; every document carries an organisation ID and every query the Defect API runs is filtered by the caller's organisation.

## Alternatives considered

- One database per organisation — More operational overhead than the scale needs.
- A separate cluster per organisation — Cost and operations too high for this scale.

## Consequences

- Cross-organisation leaks are prevented only by query scoping, so integration tests must cover it.
- Per-organisation data export or deletion needs filtered queries.

## Enforcement

judge — Reviewers check that repository queries include the organisation filter; integration tests assert cross-tenant access is denied.

## Revisit when

What this decision rests on, named under Evidence, changes.

## Evidence

Basis: stated.
- Stated by the project owner on 2026-12-21: "Accepted: Shared collections with an organisation ID on every document"
