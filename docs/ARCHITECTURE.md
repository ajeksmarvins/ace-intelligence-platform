# Architecture — v0.1

## System boundaries
- `frontend/`: presentation, navigation, accessible user interactions.
- `backend/`: business rules, validation, API contracts and future integrations.
- PostgreSQL: system-of-record database.
- Background workers and external integrations will be introduced when their requirements and operational ownership are confirmed.

## Initial module boundaries
1. Identity & access
2. Organisation
3. Operations
4. Data & systems
5. Intelligence & reporting

## Key architectural rules
- The backend is the authority for permissions and business rules.
- The frontend must never be trusted to enforce access control by itself.
- Every business record will be scoped to an organisation and, where appropriate, a programme/project.
- Sensitive actions must produce audit events.
- External data enters through staging and validation before becoming approved operational data.
- AI responses must respect the requesting user's access and cite approved source records.

## Decisions still requiring ACE confirmation
- Hosting and data residency requirements.
- Identity provider and MFA policy.
- Data classification and retention.
- Formal roles, departments and approval chains.
- Integration credentials and approved external sources.
