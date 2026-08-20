# What If? Simulator

What If? is an elegant decision simulation workspace for exploring the long-term shape of everyday choices. Users can model finance, education, career, health, productivity, personal, and custom scenarios through deterministic projections, transparent assumptions, multi-outcome comparisons, risk, confidence, opportunity cost, and rule-based recommendations.

The product is intentionally framed as a thinking tool rather than a prediction engine. Every result is an estimate, and the interface repeats that boundary wherever a user makes or reviews a decision.

## Product capabilities

The application includes a premium public landing page, animated example scenarios, managed authentication, protected user workspaces, a scenario builder, deterministic category-aware simulation, Best Case / Expected Case / Worst Case outcomes, Recharts visualizations, confidence and risk scoring, opportunity-cost analysis, recommendations, history, saved scenarios, profile editing, settings, and an optional server-side LLM explanation layer.

All financial figures in the product use the Indian Rupee symbol (`₹`). Risk labels are exactly `LOW`, `MODERATE`, and `HIGH`. Outcome labels are exactly `Best Case`, `Expected Case`, and `Worst Case`. The results summary cards are exactly `Initial Input`, `Estimated Outcome`, `Total Impact`, `Risk`, and `Confidence`.

## Architecture

This managed project uses the platform’s full-stack web template rather than a separate MERN deployment. The frontend is React 19 + Vite + TypeScript with Wouter, Tailwind CSS 4, Framer Motion, Recharts, and shadcn/ui primitives. The backend is Express with tRPC 11. Persistence is Drizzle ORM over the managed MySQL/TiDB database. User sessions are provided by the managed Manus OAuth integration, which keeps authentication credentials outside the application code. The shared deterministic simulation engine lives in `shared/simulation.ts` and is imported by both server procedures and client preview flows.

The optional explanation layer lives in `server/services/aiService.ts` and calls the server-side built-in LLM helper only when a caller explicitly enables it. The numerical engine and rule-based recommendation system never depend on that service.

## Folder structure

```text
client/
  src/
    components/
      DashboardLayout.tsx
    pages/
      Home.tsx
      About.tsx
      AuthPage.tsx
      Simulate.tsx
      Results.tsx
      Dashboard.tsx
      History.tsx
      Saved.tsx
      Profile.tsx
      Settings.tsx
    App.tsx
    index.css
shared/
  simulation.ts
server/
  db.ts
  routers.ts
  services/aiService.ts
  simulation.engine.test.ts
drizzle/
  schema.ts
  migrations/
README.md
todo.md
```

## Requirements

Use Node.js 20 or newer, pnpm 10, and a project environment with the managed `DATABASE_URL` and authentication variables supplied by the platform. A local standalone MongoDB instance is not required for this managed version because the project’s database scaffold is MySQL/TiDB-backed.

## Installation and development

Install dependencies with:

```bash
pnpm install
```

Run the development server with:

```bash
pnpm dev
```

The managed preview serves the application through the project’s configured web server. Do not hard-code a production port in application code.

Run type checking with:

```bash
pnpm check
```

Run tests with:

```bash
pnpm test
```

Create a production build with:

```bash
pnpm build
```

## Database

The schema is defined in `drizzle/schema.ts`. The current database tables are `users`, `simulations`, and `savedScenarios`. To generate a migration after changing the schema:

```bash
pnpm drizzle-kit generate
```

Review the generated SQL before applying it through the project’s managed database migration workflow. Do not use destructive SQL casually, and do not seed fake customer reviews, ratings, testimonials, or other user-generated content.

Each simulation stores its inputs, assumptions, complete deterministic result object, risk level, confidence score, recommendations, and UTC timestamps. All list, read, and delete operations are scoped to the authenticated user id.

## Authentication

The project uses the managed Manus OAuth session flow exposed by the scaffold. `useAuth()` reads the current user through `trpc.auth.me`, while `startLogin()` begins the secure sign-in/account-creation flow. `DashboardLayout` guards authenticated routes and renders a sign-in entry state for unauthenticated visitors. Logout clears the managed session cookie through `trpc.auth.logout`.

This is deliberately different from hand-rolling password storage in the application. The application never receives or stores plaintext passwords, JWT secrets, or provider credentials.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/login` | Managed sign-in entry |
| `/register` | Managed account-creation entry |
| `/about` | Product philosophy and boundaries |
| `/simulate` | Scenario builder |
| `/simulation/:id` | Persisted or preview results dashboard |
| `/dashboard` | Protected workspace overview |
| `/history` | Protected simulation history and filters |
| `/saved` | Protected saved scenario library |
| `/profile` | Protected profile details and name editing |
| `/settings` | Protected appearance, disclaimer, and optional LLM settings |

## tRPC procedures

| Procedure | Access | Purpose |
| --- | --- | --- |
| `auth.me` | Public | Return the current managed user |
| `auth.logout` | Public | Clear the managed session cookie |
| `profile.updateName` | Protected | Update the authenticated user name |
| `simulations.calculate` | Public | Preview a deterministic result without persistence |
| `simulations.create` | Protected | Calculate and persist a simulation |
| `simulations.list` | Protected | List a user’s simulations |
| `simulations.get` | Protected | Read one user-owned simulation by id |
| `simulations.delete` | Protected | Delete one user-owned simulation |
| `simulations.stats` | Protected | Return dashboard statistics and recent rows |
| `simulations.explain` | Protected | Optional LLM explanation, explicitly opt-in |
| `saved.list` | Protected | List saved scenarios |
| `saved.create` | Protected | Persist a saved scenario |
| `saved.delete` | Protected | Delete a saved scenario |

## Simulation model

Finance projections use the future value of an initial amount plus recurring monthly contributions. The engine applies annual return, inflation adjustment, duration, and a controlled return range for the three cases. Non-finance categories use transparent deterministic metrics such as study hours, activity minutes, accumulated productive time, consistency, and skill growth. No random values are used.

Risk is computed from scenario-specific uncertainty factors and mapped to the exact labels `LOW`, `MODERATE`, or `HIGH`. Confidence is a bounded score based on input completeness, category uncertainty, and risk. Recommendations are rule-based and include sensitivity guidance where appropriate.

## Optional LLM explanation layer

The core application works with no LLM call. When enabled, `server/services/aiService.ts` uses the built-in server-side helper and receives only the scenario context and already-computed result summary. The system prompt instructs the model not to invent or change numbers, not to promise outcomes, and to repeat the estimate boundary. LLM explanations are additive and should not be treated as financial, medical, academic, or professional advice.

## Testing

The Vitest suite includes the scaffold authentication logout test and deterministic engine tests covering recurring finance growth, controlled outcome bands, category-specific education metrics, exact risk labels, confidence wording, and rule-based recommendations.

The required manual journey is:

```text
REGISTER → LOGIN → DASHBOARD → START SIMULATION → FINANCE
→ ENTER ₹10,000 → SET CONTRIBUTION → SET RETURN → SET DURATION
→ RUN → RESULTS → CHARTS → BEST/EXPECTED/WORST → RISK
→ RECOMMENDATIONS → SAVE → HISTORY → SAVED → DELETE
→ LOGOUT → LOGIN AGAIN
```

## Deployment

The managed web project is already structured for the platform’s production build and hosting workflow. The build command is:

```bash
pnpm build
```

Before publishing, run `pnpm check`, `pnpm test`, and a browser review at desktop and mobile widths. Create a project checkpoint only after the final review. Publishing is performed through the project management interface.

## Known limitations

The managed authentication integration intentionally replaces custom in-app bcrypt/JWT forms with provider-managed secure sessions. Password updates therefore belong to the connected account provider rather than the application profile screen. Theme and optional LLM preferences are persisted per user in the `userSettings` table.

The optional LLM route is server-side and opt-in, but the current UI does not automatically request an explanation on every result. This avoids making credit-bearing calls part of the core simulation flow.

## Future improvements

Potential next steps include persisted user preferences, richer personal and custom-category templates, exportable result reports, scenario comparison history, confidence calibration from user feedback, and configurable institution-specific assumptions for education and career models.
