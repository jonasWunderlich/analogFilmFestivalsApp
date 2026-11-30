# AnalogCinemaApp

Angular Frontend App für ein Kalender Archiv analoger Filmevents

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Vitest](https://vitest.dev) (jsdom) in watch mode.
Use `npm run test:ci` for a single run and `ng test --coverage` for a coverage report.

Shared test providers (store, router, http testing, toastr) live in `src/testing/test-providers.ts`;
global test setup (e.g. browser API stubs for jsdom) lives in `src/test-setup.ts`.

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

# TODOs

- Popup in Kalender
- Popup in Karte
- Festival als einheitliche Punkte in Karte
- Punkte in Karte schöner gestalten
- Events via Navigation in Festivals, Reihen und Specials aufteilen

# Geplante Backend Endpunkte (bisher nur statisch gemockt)

Events:
`analogkino.net/backend/event`
`analogkino.net/backend/event/:id`
`analogkino.net/backend/event/:id/auditoriums`
`analogkino.net/backend/event/:id/projections`
`analogkino.net/backend/event/:id/reports`
`analogkino.net/backend/event/type/:type`

Kinos:
`analogkino.net/backend/cinema/`
`analogkino.net/backend/cinema/:id`
`analogkino.net/backend/cinema/:id/auditoriums`
`analogkino.net/backend/cinema/:id/projections`
`analogkino.net/backend/cinema/:id/reports`

Erfahrungsberichte:
`analogkino.net/backend/report/`
`analogkino.net/backend/report/:id`

Aufführungen:
`analogkino.net/backend/projection/`
`analogkino.net/backend/projection/:id`
`analogkino.net/backend/cinprojectionema/:id/reports`
