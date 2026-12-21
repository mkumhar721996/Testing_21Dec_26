# ADR Index

One line per decision — the rule, not the reasoning. Read the full ADR (`.arc/decisions/ADR-NNNN-*.md`) for context and rationale.

## Accepted — binding rules

| ADR | Category | Status | Rule |
|---|---|---|---|
| ADR-0001 | component | accepted | The web client talks to the backend only through the Defect API over REST. |
| ADR-0002 | component | accepted | The mobile client talks to the backend only through the Defect API over REST. |
| ADR-0003 | component | accepted | All defect data is read and written through the Defect API's REST endpoints. |
| ADR-0004 | component | accepted | Defect data is stored in MongoDB Atlas and accessed only by the Defect API. |
| ADR-0005 | component | accepted | Users authenticate through Cognito; the API accepts only Cognito-issued tokens. |
| ADR-0006 | component | accepted | Payments are made only through Stripe or PayPal, called from the Defect API. |
| ADR-0007 | nfr | accepted | The sign-in and defect create/view journey meets 99.9% monthly availability. |
| ADR-0008 | nfr | accepted | The system is sized for up to 50,000 users without redesign. |
| ADR-0009 | deployment_target | accepted | Every deployable runs as a container on AWS ap-southeast-1, promoted Dev to Stage to Prod by GitHub Actions. |
| ADR-0010 | integration_surface | accepted | The Defect API handles subscription billing for customer organisations through Stripe and PayPal; clients never call them directly. |
| ADR-0011 | cross_cutting | accepted | Confidential business data is encrypted in transit and at rest. |
| ADR-0012 | cross_cutting | accepted | Every document carries an organisation ID, and the Defect API scopes every read and write to the caller's organisation. |
| ADR-0013 | cross_cutting | accepted | React Native |
