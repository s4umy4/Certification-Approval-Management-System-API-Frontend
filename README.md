# Certification Approval Management System: Frontend (FSD-31)

React single-page app for the Spring Boot backend. Merge the sections below into the root README of your repository
(the assignment needs ONE README with overview, tech stack, roles, API endpoints, database schema, run steps and live links).

## Tech stack
React 19, Vite, React Router, Axios, plain CSS. JWT is sent as `Authorization: Bearer <token>`.

## Screens and roles
| Screen | Route | Role |
|---|---|---|
| Login / Register | `/login`, `/register` | public |
| Applicant dashboard (my requests + live status) | `/` | APPLICANT |
| Submit certification request | `/submit` | APPLICANT |
| Request status | `/requests/:id` | APPLICANT (own requests only) |
| Verifier dashboard (all requests, filter by status) | `/` | VERIFIER |
| Review and verify / reject | `/review/:id` | VERIFIER |

Role control: the menu, the routes (`RequireAuth roles=[...]`) and the buttons are role-based, and the backend enforces it again (403).
Single verification: Verify / Reject appear only while the status is `PENDING`; a second attempt returns 409 and the page reloads the final state.

## Run locally
1. Start the backend (see backend README) on http://localhost:8080
2. `npm install`
3. Copy `.env.example` to `.env` (`VITE_API_URL=http://localhost:8080`)
4. `npm run dev` then open http://localhost:5173

## Deploy (Vercel)
Import the repo, set Root Directory to the frontend folder, add the env variable `VITE_API_URL=<live backend URL>`, deploy.
Then add the Vercel URL to `CORS_ALLOWED_ORIGINS` on the backend and redeploy it.

## Live links
- Frontend: https://certification-approval-frontend.vercel.app/
- Backend: https://certification-approval-management-system-7s1z.onrender.com
