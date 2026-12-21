---
id: ADR-0013
category: cross_cutting
title: Build the Mobile App with React Native (TypeScript, Jest, Detox)
status: accepted
superseded_by: null
component_id: comp_mobile_app
rule: React Native
decision: React Native
evidence:
- type: note
  ref: ADR-0002
- type: note
  ref: TESTING-21DEC-26-CHORE-010
- type: note
  ref: 'Project owner (usr_664163e8e635) answered: React Native'
- type: note
  ref: .arc/config/components.yaml comp_mobile_app and comp_web_app setup decisions
    (TypeScript, pnpm)
- type: note
  ref: Checkout has no apps/ directory
contested: true
alternatives:
- option: 'Flutter (Dart): rejected because it adds a second client language and toolchain
    beside the TypeScript web app, with no code or skill sharing.'
consequences:
- CHORE-010 can scaffold apps/mobile with React Native, TypeScript, pnpm, Jest (unit)
  and Detox (e2e).
- TypeScript types and API client code can be shared with the Next.js web app, but
  all backend access still goes through the Defect API over REST (ADR-0002).
- Detox e2e needs iOS simulator and Android emulator runners in GitHub Actions, adding
  CI cost.
- React Native and native module upgrades are a recurring maintenance burden.
- The mobile stack entry in components.yaml moves from Proposed to confirmed.
decided_by_work_item: TESTING-21DEC-26-CHORE-014
decided_by_run: run_8ce69ff25cd8
---

## The decision to make

Is the Mobile App built with React Native (TypeScript, Jest, Detox) or Flutter?

## Why it is needed

CHORE-010 scaffolds apps/mobile, but the mobile stack is only Proposed; 'Flutter is the open alternative'

## Context

CHORE-010 scaffolds apps/mobile, but the mobile stack was only Proposed with Flutter noted as the open alternative. ADR-0002 fixes only that mobile talks to the Defect API over REST (and Cognito for sign-in), not the framework. No apps/ directory exists yet, so nothing is built that would have to be migrated. The web app is already TypeScript with pnpm, so the project has an existing TypeScript toolchain.

## Options

### React Native (recommended)

Cost: Low start-up: stack already proposed; ongoing cost is upgrades and mobile e2e CI infrastructure.

Pros:
- Same language (TypeScript) and package manager (pnpm) as the Next.js web app
- Large JS/TS hiring pool and ecosystem
- Jest and Detox are the already-proposed test tools
- Matches ADR-0002 wording and the owner's stated choice

Cons:
- Depends on native bridge/modules and upgrade churn
- Detox CI needs simulators/emulators, which is slow and flaky-prone
- UI can differ subtly between iOS and Android

### Flutter

Cost: Higher: new language and toolchain, rewriting the proposed test stack, and updating ADR-0002 wording.

Pros:
- Single rendering engine gives consistent UI on iOS and Android
- Strong built-in tooling and widget testing
- Good performance without a JS bridge

Cons:
- Introduces Dart, a second client language, with no sharing with the TypeScript web app
- Different test and CI stack from the proposed Jest/Detox
- Contradicts the stack already written into ADR-0002 and components.yaml, needing edits

## Decision

React Native

## Outcome

Adopted

## Rationale

The project owner chose React Native. It fits the existing TypeScript/pnpm toolchain used by the web app, keeps one language across clients, and the REST-only rule (ADR-0002) means no framework-specific backend integration is needed. Flutter's advantages (rendering consistency, single UI toolkit) do not outweigh adding Dart as a second client language for a greenfield team already on TypeScript.

## Alternatives considered

- Flutter (Dart): rejected because it adds a second client language and toolchain beside the TypeScript web app, with no code or skill sharing.

## Consequences

- CHORE-010 can scaffold apps/mobile with React Native, TypeScript, pnpm, Jest (unit) and Detox (e2e).
- TypeScript types and API client code can be shared with the Next.js web app, but all backend access still goes through the Defect API over REST (ADR-0002).
- Detox e2e needs iOS simulator and Android emulator runners in GitHub Actions, adding CI cost.
- React Native and native module upgrades are a recurring maintenance burden.
- The mobile stack entry in components.yaml moves from Proposed to confirmed.

## Evidence

- ADR-0002
- TESTING-21DEC-26-CHORE-010
- Project owner (usr_664163e8e635) answered: React Native
- .arc/config/components.yaml comp_mobile_app and comp_web_app setup decisions (TypeScript, pnpm)
- Checkout has no apps/ directory
