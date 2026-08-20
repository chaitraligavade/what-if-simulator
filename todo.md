# What If? Simulator — Project TODO

## Foundation and quality

- [x] Initialize the managed full-stack project structure and configuration.
- [x] Create and maintain this project tracker.
- [x] Keep all secrets in managed environment variables and never expose credentials to the client; client audit found only the intended `VITE_FRONTEND_FORGE_API_KEY`.
- [x] Add a complete README with architecture, folder structure, setup, database, API, testing, and deployment instructions.
- [x] Document managed environment requirements in README without committing `.env` or secret values.
- [x] Ensure all asynchronous flows expose loading, error, success, and empty states.
- [x] Verify semantic HTML, labels, keyboard navigation, focus states, sufficient contrast, and meaningful errors (core audit: 6 labels, 69 focus styles, 19 aria labels, 3 alert regions).
- [x] Verify no horizontal overflow at desktop, tablet, and 375px mobile widths.
- [x] Run type checking, unit tests, build checks, and review the core public/protected flows before delivery.

## Public experience and routes

- [x] Build the premium landing page with the “What If?” hero, tagline, Framer Motion entrance/reveal animations, and responsive navigation.
- [x] Add landing-page feature highlights for simulating decisions, comparing outcomes, understanding risk, visualizing the future, and tracking decisions.
- [x] Add the complete example set: invest ₹10,000, save ₹100/day, study 2 extra hours, exercise 30 minutes, and spend vs save.
- [x] Make example cards route into the scenario builder with prefilled templates.
- [x] Add the `/simulate` route and a functional scenario-builder entry flow.
- [x] Add the `/` landing route, `/login`, `/register`, `/dashboard`, `/simulate`, `/simulation/:id`, `/history`, `/saved`, `/profile`, `/settings`, and `/about` routes.
- [x] Use internal client-side navigation for internal routes and avoid hard-coded internal anchors.
- [x] Add footer links, copyright “© 2026 What If? Simulator”, and the required estimate/advice disclaimer.

## Authentication and account

- [x] Implement register, login, logout, and get-current-user flows using the managed authentication integration.
- [x] Keep protected application routes inaccessible to unauthenticated users.
- [x] Display user name, email, account creation date, and a personalized welcome message.
- [x] Support name updates and managed password/security guidance through the profile/settings experience.
- [x] Ensure password data is never returned in user responses.

## Data model and persistence

- [x] Extend the database schema with simulations and saved scenarios.
- [x] Persist scenario title, category, scenario text, inputs, assumptions, results, risk level, confidence, recommendations, and UTC-normalized server-write timestamps.
- [x] Add protected procedures for create/list/read/delete simulations and create/list/delete saved scenarios.
- [x] Add profile and settings procedures with validation and authorization.
- [x] Keep all database access behind server-side procedures and return consistent typed responses.

## Scenario builder

- [x] Support exactly seven categories: Finance, Education, Career, Health & Lifestyle, Productivity, Personal Decisions, and Custom.
- [x] Support scenario title, free-form scenario description, category-specific numerical inputs, duration, and frequency.
- [x] Validate required fields, positive numbers, duration bounds, category values, and scenario input ranges on both client and server.
- [x] Add usable templates for invest, save, study, exercise, and spend-versus-save decisions.

## Deterministic simulation engine

- [x] Implement a pure deterministic simulation service with no random numbers.
- [x] Finance: implement future value of recurring investment, initial amount, monthly contributions, annual return, inflation, duration, yearly breakdown, invested amount, growth, profit, and inflation-adjusted value.
- [x] Education: calculate total study hours, consistency score, projected improvement indicator, and time investment.
- [x] Productivity: calculate additional productive hours, accumulated time, and productivity score.
- [x] Health & Lifestyle: calculate activity frequency, duration, consistency, accumulated activity, habit consistency, and progress indicator.
- [x] Career: calculate skill-development hours, duration, starting skill level, skill-growth indicator, and consistency score.
- [x] Personal Decisions and Custom: apply transparent rule-based baselines and show assumptions.
- [x] Generate controlled Best Case, Expected Case, and Worst Case outcomes from explicit assumption adjustments rather than meaningless randomness.
- [x] Label outcomes exactly “Best Case”, “Expected Case”, and “Worst Case”.

## Risk, confidence, opportunity cost, and recommendations

- [x] Calculate deterministic risk score and label it exactly LOW, MODERATE, or HIGH.
- [x] Explain finance risk using return assumption, duration, contribution, and volatility assumptions.
- [x] Explain non-finance risk using uncertainty, consistency requirement, time commitment, and external factors.
- [x] Calculate confidence from input completeness, assumptions, scenario type, and uncertainty; never present it as a guarantee.
- [x] Add opportunity-cost comparisons for spend vs invest, study vs entertainment, saving vs spending, and skill development vs passive time.
- [x] Explain opportunity cost in plain language.
- [x] Build result-driven rule-based recommendations; do not label rule-based logic as AI.
- [x] Add sensitivity guidance for contribution, return assumptions, lower-risk alternatives, and weekly time commitments.

## Results and analytics

- [x] Build the `/simulation/:id` results dashboard.
- [x] Show the scenario title and a summary beginning “You simulated what could happen if…”.
- [x] Show summary cards labeled exactly “Initial Input”, “Estimated Outcome”, “Total Impact”, “Risk”, and “Confidence”.
- [x] Add real-data Recharts line chart, bar chart, and scenario comparison chart.
- [x] Show finance time-series x-axis as Time and y-axis as Value, with Best/Expected/Worst series.
- [x] Show assumptions, risk factors, confidence explanation, positive outcomes, negative outcomes, opportunity cost, time projections, and recommendations.
- [x] Add a prominent disclaimer that simulations are estimates, not guaranteed predictions or financial, medical, academic, or professional advice.
- [x] Add save/rerun actions that persist the simulation and lead to history/saved views.

## Dashboard, history, saved scenarios, and settings

- [x] Build the post-login dashboard with Welcome, [Name], quick actions, total simulations, finance simulations, average risk, and recent simulations.
- [x] Build history with title, category, date, risk, outcome, view, delete, and filters for category, date, and risk.
- [x] Build saved scenarios library with title, category, inputs, delete, and quick rerun.
- [x] Build profile/settings pages with name, email, creation date, name update, managed sign-in security guidance, disclaimer, and persisted optional LLM configuration.
- [x] Use responsive dashboard navigation and an empty state for users without simulations.

## Optional LLM layer

- [x] Add an AI-service abstraction behind a server-side feature boundary.
- [x] Keep the core simulation and recommendation engines fully functional when no LLM key is configured.
- [x] When enabled, allow an LLM to convert numerical projections into conversational summaries and personalized advice.
- [x] Keep LLM output additive, clearly distinguish it from deterministic calculations, and never fabricate numerical results.

## Verification

- [x] Add Vitest coverage for auth logout state, deterministic finance formulas, category calculations, risk/confidence labels, opportunity costs, and recommendations.
- [x] Verify the public landing → builder → preview results → charts/outcomes/risk/recommendations flow and protected navigation states (dashboard, history, profile, and settings reviewed).
- [x] Capture desktop and mobile previews and fix layout, contrast, overflow, or interaction issues discovered during review.
- [x] Save one final checkpoint only after all required features are marked complete and the project passes the final review.
