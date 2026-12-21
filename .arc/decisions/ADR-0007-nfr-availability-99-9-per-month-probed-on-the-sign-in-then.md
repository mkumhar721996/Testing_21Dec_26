---
id: ADR-0007
category: nfr
title: "NFR: Availability \u2014 99.9% per month, probed on the sign-in then create/view\
  \ defect user journey"
status: accepted
superseded_by: null
dimension: Availability
metric: Monthly availability of sign-in and defect create/view journey
threshold: 99.9% per month, probed on the sign-in then create/view defect user journey,
  at up to 50,000 users
component_id: null
needs_dedicated_tracking: true
rule: The sign-in and defect create/view journey meets 99.9% monthly availability.
evidence:
- type: human
  ref: Availability target 99.9%
  by: the project owner, at setup
  date: '2026-12-21'
basis: stated
scope:
- comp_web_app
- comp_mobile_app
- comp_defect_api
- comp_defect_database
- comp_identity_provider
rationale: The journey crosses both clients, the API, the database and sign-in, so
  each must support the target.
draft_key: nfrs|availability|
---

## Context

The journey crosses both clients, the API, the database and sign-in, so each must support the target.

Grounded in the person's words ("Availability target 99.9%").

## Decision

**Rule.** The sign-in and defect create/view journey meets 99.9% monthly availability.

Monthly availability of sign-in and defect create/view journey: 99.9% per month, probed on the sign-in then create/view defect user journey, at up to 50,000 users

## Revisit when

The requirement or its threshold changes.

## Evidence

Basis: stated.
- Stated by the project owner, at setup on 2026-12-21: "Availability target 99.9%"
