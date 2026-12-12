# Dynamic Form Renderer — FE-009

A small React + TypeScript frontend prototype that reads a JSON form schema and renders text, select, and checkbox controls.

## Features
- JSON-driven rendering of three required field types: text, select, checkbox.
- Reusable `DynamicForm` component with typed schema props.
- Required-field validation, text length checks, and basic email validation for fields whose ID contains `email`.
- Accessible labels, keyboard-operable native controls, and inline error messages.
- Simulated asynchronous loading state, empty-schema state, and invalid-schema error state.
- Responsive layout for desktop and mobile.
- Local-only sample submission; no backend or real company integration.

## Requirements
Node.js 18 or later and npm.

## Run locally
```bash
npm install
npm run dev
```
Open the local address printed by Vite (usually http://localhost:5173).

## Test and build
```bash
npm test
npm run build
npm run preview
```

## Change the form
Edit `src/data/sampleForm.json`. Every field needs a unique `id`, a supported `type`, and a `label`.
- `text`: optional `placeholder`, `required`, `minLength`, `maxLength`
- `select`: `options` array and optional `placeholder`, `required`
- `checkbox`: optional `required`

Example:
```json
{ "id": "department", "type": "select", "label": "Department", "options": ["IT", "HR"] }
```

## Project structure
- `src/components/DynamicForm.tsx` — reusable renderer and validation
- `src/types/form.ts` — TypeScript field/schema definitions
- `src/data/sampleForm.json` — synthetic sample configuration
- `src/App.tsx` — loading/error states and page layout
- `src/components/DynamicForm.test.tsx` — component tests

## Limitations
This assessment prototype has no API, database, authentication, or server-side persistence. Form responses are held in browser memory only. The loading and error states are demonstrated locally; the included sample JSON is bundled with the app.

## Deployment
Push this folder to a public GitHub repository. In Vercel, import that repository and use the default Vite settings:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

After deployment, add the public GitHub repository URL and the Vercel deployment URL to the assessment submission portal.

## Assessment alignment
The prototype covers the task brief's text, select, and checkbox rendering from JSON; reusable typed component; mock/synthetic data; loading, empty, and error states; validation; accessibility; responsive layout; and basic tests.