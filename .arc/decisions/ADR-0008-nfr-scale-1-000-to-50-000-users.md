---
id: ADR-0008
category: nfr
title: "NFR: Scale \u2014 1,000 to 50,000 users"
status: accepted
superseded_by: null
dimension: Scale
metric: Registered users
threshold: 1,000 to 50,000 users
component_id: null
needs_dedicated_tracking: true
rule: The system is sized for up to 50,000 users without redesign.
evidence:
- type: human
  ref: Expected scale 1,000 to 50,000 users
  by: the project owner, at setup
  date: '2026-12-21'
basis: stated
scope:
- comp_defect_api
- comp_defect_database
- comp_web_app
- comp_mobile_app
rationale: User load lands on the clients, the API and the database.
draft_key: nfrs|scale|
---

## Context

User load lands on the clients, the API and the database.

Grounded in the person's words ("Expected scale 1,000 to 50,000 users").

## Decision

**Rule.** The system is sized for up to 50,000 users without redesign.

Registered users: 1,000 to 50,000 users

## Revisit when

The requirement or its threshold changes.

## Evidence

Basis: stated.
- Stated by the project owner, at setup on 2026-12-21: "Expected scale 1,000 to 50,000 users"
