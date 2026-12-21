---
id: ADR-0006
category: component
title: Payment Provider
status: accepted
superseded_by: null
component_id: comp_payment_provider
responsibility: Hosted payment processing via Stripe and PayPal.
kind: managed_service
split_reason: Third-party SaaS the project only calls.
rule: Payments are made only through Stripe or PayPal, called from the Defect API.
evidence:
- type: human
  ref: 'Integrations: Stripe; PayPal'
  by: the project owner, at setup
  date: '2026-12-21'
basis: stated
draft_key: components|payment provider
---

## Context

Kept separate because Third-party SaaS the project only calls.

Grounded in the person's words ("Integrations: Stripe; PayPal").

## Decision

**Rule.** Payments are made only through Stripe or PayPal, called from the Defect API.

Hosted payment processing via Stripe and PayPal.

## Alternatives considered

The draft recorded none for this component.

## Consequences

The draft recorded none for this component.

## Revisit when

The reason it is kept separate no longer holds (Third-party SaaS the project only calls).

## Evidence

Basis: stated.
- Stated by the project owner, at setup on 2026-12-21: "Integrations: Stripe; PayPal"
