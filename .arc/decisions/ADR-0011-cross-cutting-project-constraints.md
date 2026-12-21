---
id: ADR-0011
category: cross_cutting
title: 'Cross-cutting: Project constraints'
status: accepted
superseded_by: null
component_id: null
rule: Confidential business data is encrypted in transit and at rest.
decision: '- Monorepo for all components.

  - REST API style.

  - Tests: unit, integration and end-to-end.

  - Data is confidential business data: encrypt in transit and at rest.'
evidence:
- type: human
  ref: Monorepo; REST; Integration, Unit, End-to-end; Confidential business data
  by: the project owner, at setup
  date: '2026-12-21'
basis: stated
draft_key: cross_cutting_concerns|project constraints
---

## Context

Grounded in the person's words ("Monorepo; REST; Integration, Unit, End-to-end; Confidential business data").

## Decision

**Rule.** Confidential business data is encrypted in transit and at rest.

- Monorepo for all components.
- REST API style.
- Tests: unit, integration and end-to-end.
- Data is confidential business data: encrypt in transit and at rest.

## Revisit when

What this decision rests on, named under Evidence, changes.

## Evidence

Basis: stated.
- Stated by the project owner, at setup on 2026-12-21: "Monorepo; REST; Integration, Unit, End-to-end; Confidential business data"
