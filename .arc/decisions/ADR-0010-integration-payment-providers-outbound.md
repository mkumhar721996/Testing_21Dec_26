---
id: ADR-0010
category: integration_surface
title: 'Integration: Payment Providers (outbound)'
status: accepted
superseded_by: null
component_id: null
rule: The Defect API handles subscription billing for customer organisations through
  Stripe and PayPal; clients never call them directly.
evidence:
- type: human
  ref: 'Accepted: Subscription billing for customer organisations; Stripe; PayPal'
  by: the project owner
  date: '2026-12-21'
basis: stated
draft_key: integration_surface|payment providers|
---

## Context

Grounded in the person's words ("Accepted: Subscription billing for customer organisations; Stripe; PayPal").

## Decision

**Rule.** The Defect API handles subscription billing for customer organisations through Stripe and PayPal; clients never call them directly.

Payment Providers (outbound)

## Revisit when

The external system or the way this system talks to it changes.

## Evidence

Basis: stated.
- Stated by the project owner on 2026-12-21: "Accepted: Subscription billing for customer organisations; Stripe; PayPal"
