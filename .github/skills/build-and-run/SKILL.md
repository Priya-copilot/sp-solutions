---
name: build-and-run
description: Install dependencies, build, test, and run the SP Solutions Angular application. Use whenever the app needs to be started or validated locally.
---

# Build and run SP Solutions

Run commands from the repository root.

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- PowerShell on Windows

## Install dependencies

```powershell
npm.cmd install
```

For a clean install that follows `package-lock.json`:

```powershell
npm.cmd ci
```

## Start the development server

```powershell
npm.cmd start
```

Open `http://localhost:4200/`. The application reloads when source files change.

To start on another port:

```powershell
npm.cmd start -- --port 4201
```

## Validate and build

Run tests:

```powershell
npm.cmd test
```

Create the production build:

```powershell
npm.cmd run build
```

The static output is written to `dist/sp-solutions/browser`.

For a watched development build:

```powershell
npm.cmd run watch
```

## Troubleshooting

- If dependencies are missing or stale, run `npm.cmd ci`.
- If Angular reports a Node.js version problem, use Node.js 20.19+ or 22.12+
  LTS and reinstall dependencies.
