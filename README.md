# AgriConnect: Smart Farmer-Buyer Marketplace

AgriConnect is a college capstone project that will connect farmers and buyers through a shared marketplace. This Phase 1 setup provides the frontend and backend foundation; product features will be added in later phases.

## Technology stack

- Frontend: React, Vite, JavaScript, Tailwind CSS, React Router, Axios, Lucide React
- Backend: Node.js, Express, MongoDB/Mongoose, dotenv, bcrypt, jsonwebtoken, cors, cookie-parser
- Development: npm, Nodemon, ESLint, Git, GitHub, concurrently

## Project structure

```text
AgriConnect/
├── frontend/       # React application
├── backend/        # Express API
├── docs/           # Architecture and API notes
├── package.json    # Root scripts for both apps
└── README.md
```

Frontend pages and components are grouped by shared UI, layout, and user area. Backend code is grouped by configuration, routes, controllers, models, middleware, services, and validation. Keep module work in its corresponding area and coordinate changes to shared files.

## Installation

Install Node.js (LTS), then from the repository root run:

```bash
npm install
npm run install:all
```

Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`. Fill in a local MongoDB connection string and a private random JWT secret in the backend environment file. Never commit `.env` files.

## Run locally

From the root, start both applications with:

```bash
npm run dev
```

The Vite frontend is available at http://localhost:5173 and the API at http://localhost:5000. Check `http://localhost:5000/api/health` for the backend health response. You can also run one app with `npm run dev:frontend` or `npm run dev:backend`.

MongoDB is not required for the health endpoint. Database connection is configured through `MONGODB_URI` for future modules.

## Development workflow

1. Pull the latest `main` branch before starting work.
2. Create a focused branch, such as `feature/auth-ui` or `docs/api-overview`.
3. Keep changes within your module's folders; discuss shared configuration changes with the team.
4. Run the app locally and review your diff before committing.
5. Commit focused changes with clear messages and open a pull request to `main`.
6. Ask another teammate to review; resolve conflicts together and avoid committing secrets or generated `node_modules` folders.

## Six-member collaboration

Use one shared GitHub repository for the whole project. Agree on module ownership and shared-file owners in the team. Keep module-specific work in separate branches and folders, communicate API contracts before depending on another module, and use pull requests for integration. Avoid direct pushes to `main`; review changes to root scripts, shared components, and backend app configuration together.

## GitHub first push

Create an empty shared repository on GitHub (without initializing a README or license), then from this already initialized local repository run:

```bash
git add .
git commit -m "chore: initialize AgriConnect project"
git branch -M main
git remote add origin https://github.com/<organization-or-owner>/<repository>.git
git push -u origin main
```

Replace the remote URL with the team's repository URL. Invite all six members with appropriate access before they begin contributing.
