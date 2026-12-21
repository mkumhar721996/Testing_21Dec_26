---
id: ADR-0002
category: component
title: Mobile App
status: accepted
superseded_by: null
component_id: comp_mobile_app
responsibility: Mobile client (iOS/Android) for reporting and following defects; built
  with React Native.
kind: mobile
split_reason: Mobile is a different client runtime from the web app.
talks_to:
- component_id: comp_defect_api
  interaction: sync
  evidence: 'API style: REST'
- component_id: comp_identity_provider
  interaction: sync
  evidence: Cognito
rule: The mobile client talks to the backend only through the Defect API over REST.
evidence:
- type: human
  ref: 'Accepted: React Native'
  by: the project owner
  date: '2026-12-21'
basis: stated
draft_key: components|mobile app
---

## Context

Kept separate because Mobile is a different client runtime from the web app.

Grounded in the person's words ("Accepted: React Native").

## Decision

**Rule.** The mobile client talks to the backend only through the Defect API over REST.

Mobile client (iOS/Android) for reporting and following defects; built with React Native.

## Talks to

- **Defect API** (sync) — API style: REST
- **Identity Provider** (sync) — Cognito

## Alternatives considered

The draft recorded none for this component.

## Consequences

The draft recorded none for this component.

## Revisit when

The reason it is kept separate no longer holds (Mobile is a different client runtime from the web app).

## Evidence

Basis: stated.
- Stated by the project owner on 2026-12-21: "Accepted: React Native"
