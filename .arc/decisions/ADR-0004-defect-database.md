---
id: ADR-0004
category: component
title: Defect Database
status: accepted
superseded_by: null
component_id: comp_defect_database
responsibility: Document store for defects and related data; MongoDB Atlas hosted
  on AWS ap-southeast-1.
kind: managed_service
split_reason: A provider runs the database; the project only uses it.
rule: Defect data is stored in MongoDB Atlas and accessed only by the Defect API.
evidence:
- type: human
  ref: 'Accepted: MongoDB Atlas on AWS, ap-southeast-1'
  by: the project owner
  date: '2026-12-21'
basis: stated
draft_key: components|defect database
---

## Context

Kept separate because A provider runs the database; the project only uses it.

Grounded in the person's words ("Accepted: MongoDB Atlas on AWS, ap-southeast-1").

## Decision

**Rule.** Defect data is stored in MongoDB Atlas and accessed only by the Defect API.

Document store for defects and related data; MongoDB Atlas hosted on AWS ap-southeast-1.

## Alternatives considered

The draft recorded none for this component.

## Consequences

The draft recorded none for this component.

## Revisit when

The reason it is kept separate no longer holds (A provider runs the database; the project only uses it).

## Evidence

Basis: stated.
- Stated by the project owner on 2026-12-21: "Accepted: MongoDB Atlas on AWS, ap-southeast-1"
