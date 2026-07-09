# CivicRequestsDashboard

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

# Civic Requests Dashboard

Recruitment task starter for a simplified back-office dashboard used by an official to process incoming citizen requests. The project is intentionally light on frontend product work, but includes a working API-first mock backend and Playwright e2e tests.

## Stack

- Angular 22 standalone application
- TypeScript 6
- SCSS
- Playwright Test
- Mock API implemented with Node.js `http`

Angular 22 currently expects Node `^22.22.3`, `^24.15.0`, or `>=26.0.0`. The project was scaffolded on Node `25.9.0`, so npm prints engine warnings locally. Use Node 24 LTS or Node 26+ for a clean setup.

## Install

```bash
npm install
```

Install Playwright browser binaries once per machine:

```bash
npx playwright install
```

## Development

Run the mock API:

```bash
npm run start:api
```

In a second terminal, run Angular with the API proxy:

```bash
npm start
```

Open `http://localhost:4200`.

## Mock API

Base URL: `http://localhost:3000/api/v1`

The Angular dev server proxies `/api/v1` to the mock backend through [proxy.conf.json](proxy.conf.json).

Implemented endpoints:

- `GET /todos?search=...`
- `PUT /todos/{id}`
- `DELETE /todos/{id}`

The mock keeps data in memory and periodically adds a new item while it is running to simulate a changing queue.

## Tests

Unit tests:

```bash
npm test
```

E2E tests:

```bash
npm run test:e2e
```

Playwright starts both `npm run start:api` and `npm start` automatically for e2e runs.

## Build

```bash
npm run build
```
