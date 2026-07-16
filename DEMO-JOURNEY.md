# CivicMapTrack demo journey

The landing page includes a guided tour for the four roles defined by the real project: Citizen, Field Agent, Department Admin, and Super Admin.

## Configure the real application link

Set `VITE_APP_URL` to the deployed `frontend-web` URL. If it is absent, the landing page links to the verified public repository and clearly labels it as the real web project.

## Configure demo access

Use dedicated, resettable demo users—not production accounts. Add them as deployment environment variables using `.env.example` as the template. A role’s credentials appear on the page only when both its email and password variables are configured.

## Recommended visitor journey

1. Sign in as a Citizen, review the personal dashboard, and submit a complaint with a category and map location.
2. Sign in as a Department Admin, find the new complaint, and assign it to a field agent.
3. Sign in as a Field Agent, open the assignment, add a progress update, and resolve the complaint.
4. Sign in as a Super Admin, inspect the updated totals, map layers, analytics, departments, and user management.

## Source guides

- Mobile usage: `../civic_services/README.md`
- Demo environment and scenarios: `../frontend-web/src/databaseschema/README.md`
- Database demo seed: `../frontend-web/src/databaseschema/demo_setup.sql`

The public guide is also available at `/demo-guide.html` after deployment.
