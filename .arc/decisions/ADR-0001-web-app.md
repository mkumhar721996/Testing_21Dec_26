---
id: ADR-0001
category: component
title: Web App
status: accepted
superseded_by: null
component_id: comp_web_app
responsibility: Browser client for logging, triaging, assigning and tracking defects;
  built with Next.js (React).
kind: web_ui
split_reason: Browser client is a distinct runtime from the mobile app and the API.
talks_to:
- component_id: comp_defect_api
  interaction: sync
  evidence: 'API style: REST'
- component_id: comp_identity_provider
  interaction: sync
  evidence: Cognito
rule: The web client talks to the backend only through the Defect API over REST.
evidence:
- type: human
  ref: Defect Management system for both Web and Mobile; React; Next.js
  by: the project owner, at setup
  date: '2026-12-21'
basis: stated
draft_key: components|web app
---

## Context

Kept separate because Browser client is a distinct runtime from the mobile app and the API.

Grounded in the person's words ("Defect Management system for both Web and Mobile; React; Next.js").

## Decision

**Rule.** The web client talks to the backend only through the Defect API over REST.

Browser client for logging, triaging, assigning and tracking defects; built with Next.js (React).

## Talks to

- **Defect API** (sync) — API style: REST
- **Identity Provider** (sync) — Cognito

## Alternatives considered

The draft recorded none for this component.

## Consequences

The draft recorded none for this component.

## Revisit when

The reason it is kept separate no longer holds (Browser client is a distinct runtime from the mobile app and the API).

## Evidence

Basis: stated.
- Stated by the project owner, at setup on 2026-12-21: "Defect Management system for both Web and Mobile; React; Next.js"
