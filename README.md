# Financial Transactions

A simple financial transaction management interface built with Nuxt and TypeScript.

The application allows users to view, filter, search, and create financial transactions
while keeping the current filters in the URL.

## Features

* Display financial transactions
* Income and expense summary
* Filter by transaction type
* Search transaction descriptions
* Persist filters in URL query parameters
* Create new transactions
* Immediate list and summary updates after creating a transaction

## Tech Stack

* Nuxt
* Vue
* TypeScript
* Tailwind CSS
* Pinia
* Moment Jalaali

## State Management

Pinia is used to manage transaction data.

The transaction store contains the transaction list and actions
such as adding and fetching transactions.
This allows the transaction list and summary
to update immediately after a new transaction is created.

## Data

The project does not use a real backend.

Initial transaction data is stored locally and accessed through a small mock service
that simulates an asynchronous API request.
This also allows the application to demonstrate loading and error states.

## Filtering and Search

Transaction filters are persisted in the URL.

Example:

```text
/transactions?type=expense&search=خرید
```

This means the selected filters remain active after refreshing the page.

Search is performed on transaction descriptions and
uses a debounce delay to avoid updating the URL on every keystroke.

## Project Structure

```text
app/
  assets/
    css/
  components/
    base/
  data/
  pages/
  services/
  stores/
shared/
  types/
public/
  fonts/
```

* `app`: Nuxt application source
* `app/assets`: global styles
* `app/components`: application components
* `app/components/base`: reusable UI components such as table, modal, and toast
* `app/data`: initial mock transaction data
* `app/pages`: Nuxt routes and page metadata
* `app/services`: mock data access layer
* `app/stores`: Pinia stores
* `shared/types`: shared TypeScript types
* `public/fonts`: local font files

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3002
```

Transaction list:

```text
http://localhost:3002/transactions
```

## Production Build

```bash
npm run build
npm run preview
```
## E2E Testing

End-to-end tests are implemented with Cypress.

Open Cypress:

```bash
npx cypress open