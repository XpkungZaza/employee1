# Personnel Evaluation System

A modern, responsive Vue 3 frontend application for personnel/employee evaluation management.

## Tech Stack

- **Vue 3** — Composition API with `<script setup>`
- **Vuetify 3** — Material Design components & grid system
- **Tailwind CSS** — Utility-first custom layouts
- **Vue Router 4** — SPA routing with navigation guards
- **Pinia** — State management
- **Axios + jwt-decode** — API interaction & JWT auth

## Features

### Layouts & Views
1. **Login Screen** — Centered card with client-side validation
2. **Dashboard** — Stats cards, progress tracking, quick actions
3. **HR/Admin Management** — Topic creator, indicator setup, committee assignment, live statistics
4. **Ratee Panel** — Profile editor, self-assessment stepper, evidence uploader, PDF export, feedback viewer
5. **Evaluator Panel** — Ratee selection grid, assessment workbench, grading form, signature pad, confirmation modal

### Authentication
- Mock JWT login with role-based access control
- Router guards protecting authenticated routes
- Automatic redirect on 401 unauthorized

### Roles
- `ADMIN` — Full access to all modules
- `HR` — HR/Admin, Evaluator, and Ratee access
- `EVALUATOR` — Evaluator and Ratee access
- `RATEE` — Ratee panel only

### Demo Credentials
| Username | Password | Role |
|----------|----------|------|
| admin | admin | ADMIN |
| hr | hr | HR |
| eval | eval | EVALUATOR |
| user | user | RATEE |

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── assets/           # Global styles
├── components/       # Reusable components
├── layouts/          # Page layouts (Auth, Main)
├── plugins/          # Vuetify configuration
├── router/           # Vue Router with guards
├── stores/           # Pinia stores (auth, evaluation)
├── utils/            # Axios instance, validation rules
├── views/            # Page-level views
├── App.vue           # Root component
└── main.js           # App entry point
```

## Responsive Design

The application is fully responsive:
- **Desktop** — Full navigation drawer, multi-column layouts
- **Tablet** — Adaptive grids, collapsible navigation
- **Mobile** — Stacked layouts, touch-friendly controls, mobile nav icon

## Notes

- The application uses mock JWT tokens and mock data for demonstration.
- Replace the mock login in `src/stores/auth.js` with your actual REST API endpoint.
- Update `src/utils/axios.js` `baseURL` to point to your backend API.
- Signature pad uses HTML5 Canvas and works with both mouse and touch input.
- Evidence uploader supports both file uploads and URL links based on indicator configuration.
