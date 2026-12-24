# SP Solutions Website

A responsive Angular 21 website for SP Solutions that presents electrical,
mechanical, instrumentation, automation, turbine, boiler and export services
for industrial customers.

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Windows PowerShell or another compatible terminal

## Install

From the repository root:

```powershell
npm.cmd install
```

For a clean install from `package-lock.json`:

```powershell
npm.cmd ci
```

## Run locally

```powershell
npm.cmd start
```

Open `http://localhost:4200/`. The development server reloads automatically
when source files change.

To use another port:

```powershell
npm.cmd start -- --port 4201
```

## Build

Create a production build:

```powershell
npm.cmd run build
```

The deployable static output is written to `dist/sp-solutions/browser`.

Create a development build and watch for changes:

```powershell
npm.cmd run watch
```

## Test

Run the configured Vitest-based test runner:

```powershell
npm.cmd test
```

## Project structure

- `src/app/app.ts` - application data and enquiry behavior
- `src/app/app.html` - page sections and template
- `src/app/app.scss` - application styles
- `src/styles.scss` - global styles
- `public/` - static images, favicon and brochure assets
- `angular.json` - Angular build and development-server configuration

This project uses Angular 21.2 and the Angular CLI application builder.
