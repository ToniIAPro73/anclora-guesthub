# Canonical user review and release protocol — workspace policy v2.2
PREVIEW_VALIDATION_REQUIRED_BEFORE_PROMOTION=false
PROMOTION_REQUIRES_PREVIEW_REVIEWED_SHA=false

Finished and validated work has standing authorization (D-2026-0066): commit, push `development`, wait for CI, promote through `.github/workflows/promote.yml` (`development` -> `staging` -> `production` -> `main`, fast-forward only) and verify the effective deployment. The owner's express restrictions and this repository's own steps in this manifest prevail.

# Anclora Guesthub — Production Runtime Manifest

PRODUCTION_RUNTIME_MANIFEST_VERSION=2.0
PROMOTION_REPORT=SINGLE_SUMMARY_AT_END
PROMOTION_PARALLEL_ACROSS_REPOS=true
PROMOTION_MULTI_REPO_SCOPE_ALLOWED=true
PROMOTION_DISPATCH_FULL_CHAIN_ONCE=true
PROMOTION_STOP_ON_GATE_FAILURE=true
PROMOTION_REQUIRES_PRE_STEP_GATES=true
PROMOTION_MECHANISM=.github/workflows/promote.yml
PROMOTION_AUTHORIZATION=STANDING
PROMOTION_FLOW=development->staging->production->main
PROMOTION_SUPPORTED=true
SECRET_COMMIT_FORBIDDEN=true
SECRET_OUTPUT_FORBIDDEN=true
PROMOTION_FORCE_PUSH_ALLOWED=false
TEST_EXECUTION_POLICY=BATCHED
STOP_WHEN_SUFFICIENT_EVIDENCE=true
CAVEMAN_GRANULARITY=TASK
CAVEMAN_MODE_DEFAULT=AUTO
TOKEN_ECONOMY_POLICY=ADAPTIVE
QA_MODE_DEFAULT=AUTO
DEVELOPMENT_VALIDATION_REQUIRED=true
PUSH_TARGET=origin/development
FEATURE_BRANCHES=DISALLOWED
DEFAULT_BRANCH=development
WORKING_BRANCH=development
ANCLORA_FLOW_CONTRACT_VERSION=2.0
ANCLORA_FLOW_VERSION=1
PROMOTION_REQUIRED_CHECKS=quality
PROMOTION_AUTHORIZED_CHECK_APPS=github-actions
RUNTIME_CONTRACT_AUTHORITY=CANONICAL
STATUS=PRODUCTION_RUNTIME_CONFIRMED
LOCAL_RUNTIME_MODEL=PRODUCTION_BACKED
DO_NOT_CREATE_DEVELOPMENT_DATABASE=true

Runtime, environment, database, migration, QA and Git rules declared in this
manifest override generic agent defaults or home-directory agent policies.

<!-- ANCLORA-AOS-RUNTIME:START -->
## 0. Runtime Semantics (generated from declared facts; UNKNOWN = not verifiable)

```text
SOURCE_BRANCH=development
EXECUTION_LOCATION=LOCAL
DEPLOYMENT_PROVIDER=Vercel
PREVIEW_REQUIRED=false
```
<!-- ANCLORA-AOS-RUNTIME:END -->

## 1. Application Identity

APPLICATION_NAME=Anclora Guesthub
REPOSITORY=anclora-guesthub
APPLICATION_TYPE=fullstack
FRAMEWORK=Next.js

## 2. Runtime Topology

FRONTEND_PROVIDER=Vercel
BACKEND_PROVIDER=Vercel Serverless Functions
PRODUCTION_DOMAIN=anclora-guesthub-ediux22aa-pmi140979-6354s-projects.vercel.app
PRODUCTION_DEPLOYMENT_PROVIDER=Vercel

```text
Browser / Client
   ↓
Vercel Frontend (Next.js)
   ↓
Backend Services
   ├── Database: Neon/Postgres
   └── External Integrations
```

## 3. Production Database Contract

DATABASE_PROVIDER=Neon/Postgres
DATABASE_SCOPE=production
LOCAL_DATABASE_SCOPE=production

Local development intentionally connects to the Production database.
This is the Anclora operating model.
Do not create or switch to a Development, Preview, Staging, ephemeral,
local or alternate database unless Toni explicitly requests it.

## 4. Database Migration Contract

MIGRATION_SYSTEM=Prisma ORM
MIGRATION_STRATEGY=PRISMA_MIGRATE
MIGRATION_DIRECTORY=./prisma/migrations
MIGRATION_GATE_ADOPTED=false
MIGRATION_RUNNER=npx prisma migrate deploy

All schema migrations apply strictly against the designated production database.
Destructive drops or resets are strictly prohibited without authorization.

## 5. Storage Contract

STORAGE_PROVIDER=Vercel Blob
STORAGE_SCOPE=production

Local development utilizes production storage buckets/services according to the production-backed model.

## 6. Authentication Contract

AUTH_PROVIDER=NextAuth/Auth.js
AUTH_LOGIN_SURFACE=single branded "Continue with Anclora Identity" entry; membership-required access continues to the GuestHub/Nexus request flow
AUTH_SCOPE=production

## 7. External Services & Integrations

EXTERNAL_SERVICES=Vercel API, Production Database, Email/Notifications

## 8. Environment Files & Loading Order

ENV_FILES=.env.local (mode 0600), .env.production.local (fallback)
All local secret variables point to production services. Never commit .env files containing credentials.

## 9. Local vs Production Model

LOCAL_RUNTIME_MODEL=PRODUCTION_BACKED
DO_NOT_CREATE_DEVELOPMENT_DATABASE=true

Runtime, environment, database, migration, QA and Git rules declared in this
manifest override generic agent defaults or home-directory agent policies.

## QA Contract

QA_POLICY=WORKSPACE_PROPORTIONAL
FAST_TARGETED_TESTING_POLICY=MINIMUM_SUFFICIENT_SET
FAST_FULL_TEST_SUITE_ALLOWED=false
FULL_GATES_AFTER_EVERY_EDIT=false
REPEAT_UNCHANGED_SUCCESSFUL_GATES=false
VISUAL_QA_EXECUTION=BY_QA_MODE

QA_MINIMUM_FOR_DATABASE_MIGRATION=FULL
QA_MINIMUM_FOR_AUTH=FULL
QA_MINIMUM_FOR_RELEASE_PROMOTION=FULL

QA_AUTH_MODEL=DEDICATED_USER
QA_IS_DEDICATED=true
QA_IS_REAL_USER=false
REAL_USER_AS_QA_ALLOWED=false
QA_SCOPE=dedicated-user-owned-records
QA_REUSE=true
QA_CREATE_IF_MISSING=true
QA_DELETE_AFTER_TEST=false
QA_CREATION_CONFIRMATION_REQUIRED=false
QA_PERSISTENT_IDENTITY=qa.guesthub@anclora.local
QA_DATA_ISOLATION_MODEL=USER_OWNED_RECORDS
QA_WRITE_SCOPE=authenticated QA user records only; never query or mutate another owner's records
QA_ACCESS_REQUEST_IDENTITY=tonipmi.test@gmail.com
QA_ACCESS_REQUEST_SCOPE=server-configured Nexus QA organization; never selected by email or client input
QA_ACCESS_REQUEST_TARGET=Production isolated Nexus QA organization
QA_ACCESS_REQUEST_ROLE=guesthub:qa
QA_ACCESS_REQUEST_CONFIGURATION=GUESTHUB_ACCESS_REQUEST_SCOPE=qa + GUESTHUB_QA_APPLICANT_EMAIL + NEXUS_QA_GUESTHUB_WEBHOOK_URL + NEXUS_QA_GUESTHUB_WEBHOOK_SECRET in Vercel Development and Production; Nexus requires GUESTHUB_QA_ORG_ID + GUESTHUB_QA_WEBHOOK_SECRET + GUESTHUB_QA_APPLICANT_EMAIL
QA_ACCESS_REQUEST_STATUS=Production isolated QA organization and reviewer recorded; Vercel Development and Production QA scope, allowlist, endpoint, and dedicated credential are configured; production code deployment pending; Nexus Render Production deploy f810466 is live and its matching QA variables are active; GuestHub request 1f46819b-8382-4f56-99a9-dd2c0d84987d is pending; Data Lab request and UI review remain pending

For dedicated human QA: Use designated production test identity. Never use Toni's personal account or operational admins as QA accounts. Never delete test account after testing.

## 11. Git Branch & Operational Policy

<!-- ANCLORA-AOS:START -->
ANCLORA_AOS_AUTHORITY=anclora-governance
Canonical rules: [AOS Adoption Standard](../../anclora-governance/standards/AOS_ADOPTION_STANDARD.md). Repository-specific facts remain in this repository's `.anclora/` contracts.
<!-- ANCLORA-AOS:END -->
