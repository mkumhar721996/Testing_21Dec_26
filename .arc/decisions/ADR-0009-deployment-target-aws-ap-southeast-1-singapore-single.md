---
id: ADR-0009
category: deployment_target
title: 'Deployment target: AWS ap-southeast-1 (Singapore), single region, containers'
status: accepted
superseded_by: null
component_id: null
rule: Every deployable runs as a container on AWS ap-southeast-1, promoted Dev to
  Stage to Prod by GitHub Actions.
decision: AWS ap-southeast-1 (Singapore), single region, containers; MongoDB Atlas
  on AWS in the same region; environments Dev, Stage and Prod; CI/CD with GitHub Actions.
evidence:
- type: human
  ref: 'AWS; Asia-Pacific; Accepted: ap-southeast-1 with MongoDB Atlas'
  by: the project owner
  date: '2026-12-21'
basis: stated
draft_key: deployment_target|
---

## Context

Grounded in the person's words ("AWS; Asia-Pacific; Accepted: ap-southeast-1 with MongoDB Atlas").

## Decision

**Rule.** Every deployable runs as a container on AWS ap-southeast-1, promoted Dev to Stage to Prod by GitHub Actions.

AWS ap-southeast-1 (Singapore), single region, containers; MongoDB Atlas on AWS in the same region; environments Dev, Stage and Prod; CI/CD with GitHub Actions.

## Revisit when

The deployment target or its hosting constraints change.

## Evidence

Basis: stated.
- Stated by the project owner on 2026-12-21: "AWS; Asia-Pacific; Accepted: ap-southeast-1 with MongoDB Atlas"
