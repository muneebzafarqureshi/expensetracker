# Expense Tracker

A small React app for tracking income and expenses. Add a transaction and the balance, income and expense totals update straight away.

**[Open the live app](https://muneebzafarqureshi.github.io/expensetracker/)**

![Expense Tracker showing a balance, income and expense totals, and a transaction history](docs/screenshot.png)

## Features

- Add income (positive amounts) and expenses (negative amounts)
- See your balance, total income and total expenses
- Browse the transaction history, newest first
- Hover over a transaction to delete it

Transactions are kept in memory, so they are cleared when you reload the page.

## Built with

- [React 19](https://react.dev/), using the Context API and `useReducer` for state
- [Vite](https://vite.dev/) for development and builds
- [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/) for tests
- [ESLint](https://eslint.org/) for linting

## Getting started

You need [Node.js](https://nodejs.org/) 24.15 or later (22.22.2 or later on the 22.x line also works).

```bash
git clone https://github.com/muneebzafarqureshi/expensetracker.git
cd expensetracker
npm install
npm run dev
```

Then open the address that Vite prints, usually http://localhost:5173.

## Scripts

| Command           | What it does                             |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starts the development server            |
| `npm run build`   | Builds the app for production in `dist/` |
| `npm run preview` | Serves the production build locally      |
| `npm test`        | Runs the tests                           |
| `npm run lint`    | Checks the code with ESLint              |

## Project structure

```
src/
├── components/   UI components
├── context/      Global state: context provider and reducer
├── App.jsx       App layout
└── main.jsx      Entry point
```

## Deployment

GitHub Actions audits, lints, tests and builds every pull request. Pushes to `master` are also deployed to GitHub Pages. For that, set **Settings → Pages → Source** to **GitHub Actions** once.

## Author

[Muneeb Zafar Qureshi](https://github.com/muneebzafarqureshi)
