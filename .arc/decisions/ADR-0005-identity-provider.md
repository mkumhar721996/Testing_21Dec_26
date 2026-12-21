---
id: ADR-0005
category: component
title: Identity Provider
status: accepted
superseded_by: null
component_id: comp_identity_provider
responsibility: Hosted sign-in and user pool for web and mobile users; Amazon Cognito.
kind: managed_service
split_reason: A provider hosts it; the project neither builds nor runs it.
rule: Users authenticate through Cognito; the API accepts only Cognito-issued tokens.
evidence:
- type: human
  ref: 'Authentication and identity: Cognito'
  by: the project owner, at setup
  date: '2026-12-21'
basis: stated
draft_key: components|identity provider
---

## Context

Kept separate because A provider hosts it; the project neither builds nor runs it.

Grounded in the person's words ("Authentication and identity: Cognito").

## Decision

**Rule.** Users authenticate through Cognito; the API accepts only Cognito-issued tokens.

Hosted sign-in and user pool for web and mobile users; Amazon Cognito.

## Alternatives considered

The draft recorded none for this component.

## Consequences

The draft recorded none for this component.

## Revisit when

The reason it is kept separate no longer holds (A provider hosts it; the project neither builds nor runs it).

## Evidence

Basis: stated.
- Stated by the project owner, at setup on 2026-12-21: "Authentication and identity: Cognito"
