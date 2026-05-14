# Security Specification for MozaInvest

## Data Invariants
1. A user document exists for every registered user.
2. Transactions must be linked to a valid user.
3. Investments must be linked to a valid user and a plan.

## The "Dirty Dozen" Payloads (Testing Strategy)
... (to be filled out in firestore.rules.test.ts)

## Test Runner
file: firestore.rules.test.ts 
(Verify access control)
