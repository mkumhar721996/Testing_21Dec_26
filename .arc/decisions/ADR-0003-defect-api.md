---
id: ADR-0003
category: component
title: Defect API
status: accepted
superseded_by: null
component_id: comp_defect_api
responsibility: REST API owning defect lifecycle, projects, comments, attachments
  and background jobs (notifications, reports); the only writer of the defect database;
  built in Java with Spring Boot.
kind: api_service
split_reason: Single backend shared by both clients; background work stays inside
  it until its own NFR differs.
talks_to:
- component_id: comp_defect_database
  interaction: sync
  evidence: 'Datastore(s): MongoDB'
- component_id: comp_payment_provider
  interaction: sync
  evidence: 'Integrations: Stripe; PayPal'
rule: All defect data is read and written through the Defect API's REST endpoints.
evidence:
- type: human
  ref: 'Accepted: Java (Spring Boot)'
  by: the project owner
  date: '2026-12-21'
basis: stated
draft_key: components|defect api
---

## Context

Kept separate because Single backend shared by both clients; background work stays inside it until its own NFR differs.

Grounded in the person's words ("Accepted: Java (Spring Boot)").

## Decision

**Rule.** All defect data is read and written through the Defect API's REST endpoints.

REST API owning defect lifecycle, projects, comments, attachments and background jobs (notifications, reports); the only writer of the defect database; built in Java with Spring Boot.

## Talks to

- **Defect Database** (sync) — Datastore(s): MongoDB
- **Payment Provider** (sync) — Integrations: Stripe; PayPal

## Alternatives considered

The draft recorded none for this component.

## Consequences

The draft recorded none for this component.

## Revisit when

The reason it is kept separate no longer holds (Single backend shared by both clients; background work stays inside it until its own NFR differs).

## Evidence

Basis: stated.
- Stated by the project owner on 2026-12-21: "Accepted: Java (Spring Boot)"
