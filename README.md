# HealthCoverSim

HealthCoverSim is a full-stack private health insurance quote simulator developed for CSE3CWA Assessment 1.

The application allows users to create, view, edit, update, and delete private health insurance quotes. It calculates estimated monthly and yearly premiums based on cover type, hospital cover, extras cover, applicant ages, Lifetime Health Cover loading, the Family upgrade fee, and an annual-payment discount.

> HealthCoverSim is an educational simulator only. It does not provide financial or insurance advice.

## Technologies

### Frontend

- React
- Vite
- React Router
- JavaScript
- CSS

### Backend

- Node.js
- Express
- SQLite
- better-sqlite3
- CORS
- dotenv
- nodemon

## Main Features

- Create a new health insurance quote
- View all saved quotes
- View detailed quote information and calculations
- Edit and update an existing quote
- Delete a quote
- Store quote input data in SQLite
- Calculate monthly and yearly premium estimates
- Apply Lifetime Health Cover loading separately for each applicant
- Add the Family upgrade fee automatically
- Apply an annual-payment discount only to Yearly payments
- Display warnings when cover history is set to `Not sure`
- Validate input on both the frontend and backend
- Return meaningful API errors for invalid data
- Display a readable premium explanation sheet

## Project Structure

```text
CSE3CWA-Assessment-01/
├── backend/
│   ├── db/
│   │   ├── db.js
│   │   └── init.sql
│   ├── routes/
│   │   └── quotes.js
│   ├── services/
│   │   └── quoteCalculator.js
│   ├── validation/
│   │   └── quoteValidation.js
│   ├── .env.example
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   └── test-calculator.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── quotesApi.js
│   │   ├── components/
│   │   │   ├── QuoteBreakdown.jsx
│   │   │   ├── QuoteForm.jsx
│   │   │   └── ValidationMessage.jsx
│   │   ├── pages/
│   │   │   ├── CreateQuotePage.jsx
│   │   │   ├── EditQuotePage.jsx
│   │   │   ├── QuoteDetailPage.jsx
│   │   │   └── QuoteListPage.jsx
│   │   ├── validation/
│   │   │   └── quoteFormValidation.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```text

## Installation

Clone the repository:

```bash
git clone https://github.com/ltu-23108355/CSE3CWA-Assessment-01.git
cd CSE3CWA-Assessment-01
```

Install backend dependencies:

```bash
cd backend
npm install
```

Create the backend environment file:

```bash
cp .env.example .env
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Running the Application

Open two terminal windows.

### Terminal 1 — Backend

From the project root:

```bash
cd backend
npm run dev
```

The backend runs at:

```text
http://localhost:4000
```

The backend health endpoint is:

```text
http://localhost:4000/api/health
```

### Terminal 2 — Frontend

From the project root:

```bash
cd frontend
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

The Vite development server proxies `/api` requests to the Express backend running on port 4000.

## Backend Scripts

Run the backend normally:

```bash
npm start
```

Run the backend with automatic restart during development:

```bash
npm run dev
```

Run the worked-example calculator test:

```bash
npm run test:calculator
```

## Database Initialisation

The application uses SQLite.

The database connection and initialisation logic is located in:

```text
backend/db/db.js
```

The SQL table definition is located in:

```text
backend/db/init.sql
```

When the backend starts, it:

1. reads the database path from the `.env` file;
2. opens or creates the SQLite database file;
3. reads `init.sql`; and
4. creates the `quotes` table if it does not already exist.

The default environment configuration is:

```text
PORT=4000
DB_FILE=./db/healthcoversim.db
```

The generated SQLite database file is excluded from GitHub. A new database is created automatically when the marker installs the dependencies, copies `.env.example` to `.env`, and starts the backend.

The application stores quote input values in SQLite and recalculates the premium when the quote detail page is requested. This keeps the calculation logic in one place and prevents saved calculated values from becoming outdated.

## Quote Inputs

Each quote stores the following information:

- customer name
- cover type
- Applicant 1 age
- Applicant 1 hospital cover history
- Applicant 2 age, when required
- Applicant 2 hospital cover history, when required
- hospital cover level
- extras cover level
- payment frequency
- annual-payment discount
- optional notes
- creation date and time

Applicant 2 fields are required only for `Couple` and `Family` cover. They are stored as `NULL` for `Single` cover.

## Quote Calculation

All listed base prices are per adult, per month.

### Hospital Cover Prices

| Hospital cover | Monthly price per adult |
|---|---:|
| None | $0 |
| Basic | $90 |
| Bronze | $120 |
| Silver | $160 |
| Gold | $220 |

### Extras Cover Prices

| Extras cover | Monthly price per adult |
|---|---:|
| None | $0 |
| Basic | $25 |
| Standard | $45 |
| Premium | $70 |

### Adult Count

| Cover type | Adult count |
|---|---:|
| Single | 1 |
| Couple | 2 |
| Family | 2 |

## Family Cover Calculation

Family cover includes two adults.

Children are not priced individually in this simplified simulator.

One Family upgrade fee of `$30` per month is added to the quote:

```text
Family monthly premium
= total hospital premium
+ total extras premium
+ $30 Family upgrade fee
```

## Lifetime Health Cover Loading

Lifetime Health Cover loading applies only to hospital cover. It does not apply to extras cover.

The simplified loading rule used by the simulator is:

```text
(age - 30) × 2%
```

Loading applies only when all of the following conditions are true:

- the applicant is older than 30;
- hospital cover is not `None`; and
- hospital cover history is `No`.

If the applicant's history is `Yes`, the loading is `0%`.

If the history is `Not sure`, no loading is applied. The application displays an applicant-specific warning:

```text
Applicant [1/2]: Cover history is unknown — LHC loading has not been applied. This quote may be inaccurate.
```

For Couple and Family quotes, the loading is calculated separately for Applicant 1 and Applicant 2.

## Premium Formula

The monthly premium is calculated as:

```text
hospital total
+ extras total
+ Family upgrade fee
= monthly premium
```

The yearly premium before discount is:

```text
monthly premium × 12
= yearly premium before discount
```

For Yearly payments only:

```text
yearly premium before discount
× (1 - annual discount percentage)
= yearly premium after discount
```

Monthly payments do not receive the annual-payment discount.

## Worked Example

### Input

- Cover type: Family
- Applicant 1 age: 40
- Applicant 1 cover history: No
- Applicant 2 age: 35
- Applicant 2 cover history: Yes
- Hospital cover: Silver
- Extras cover: Standard
- Payment frequency: Yearly
- Annual-payment discount: 5%

### Calculation

Applicant 1 has a 20% LHC loading:

```text
(40 - 30) × 2% = 20%
```

Applicant 1 hospital premium:

```text
$160 × 1.20 = $192
```

Applicant 2 has no LHC loading:

```text
$160
```

Hospital total:

```text
$192 + $160 = $352
```

Extras total:

```text
$45 × 2 = $90
```

Monthly premium:

```text
$352 + $90 + $30 = $472
```

Yearly premium before discount:

```text
$472 × 12 = $5,664
```

Yearly premium after the 5% discount:

```text
$5,664 × 0.95 = $5,380.80
```

### Expected Output

```text
Monthly premium: $472.00
Yearly premium before discount: $5,664.00
Yearly premium after discount: $5,380.80
```

The worked example can be verified by running:

```bash
cd backend
npm run test:calculator
```

## Validation

The frontend and backend validate the following requirements:

- customer name is required;
- cover type must be `Single`, `Couple`, or `Family`;
- applicant ages must be whole numbers between 18 and 100;
- Applicant 2 details are required for Couple and Family cover;
- hospital cover must be a valid option;
- extras cover must be a valid option;
- cover history must be `Yes`, `No`, or `Not sure`;
- payment frequency must be `Monthly` or `Yearly`;
- annual-payment discount must be between 0% and 10%;
- annual-payment discount is set to 0 for Monthly payments.

The backend returns a meaningful `400 Bad Request` response when invalid input is sent directly to the API.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/quotes` | Retrieve all saved quotes |
| GET | `/api/quotes/:id` | Retrieve one quote and its calculation |
| POST | `/api/quotes` | Create a new quote |
| PUT | `/api/quotes/:id` | Update an existing quote |
| DELETE | `/api/quotes/:id` | Delete a quote |

## User Interface

The React frontend includes:

- a quote list page;
- a quote creation page;
- a quote detail page;
- an edit page;
- conditional Applicant 2 fields;
- conditional annual-discount input;
- validation messages;
- loading and error states;
- a detailed premium breakdown;
- LHC loading information;
- warning messages;
- monthly and yearly premium estimates.

## AI Use Statement

I used ChatGPT to help me understand React, Express, SQLite, validation, API integration, and debugging concepts. It also assisted with starter code structure, reviewing validation cases, and drafting parts of the README.

I personally created and managed the project repository, ran all terminal commands, installed the dependencies, tested the API, checked the SQLite database behaviour, verified all CRUD operations, tested frontend and backend validation, and confirmed the assignment worked example calculations.

I reviewed the generated code and tested each stage before continuing. I also checked that the application could be rebuilt and run after restarting the Ubuntu virtual machine.

One implementation decision I made was to store the quote input fields in SQLite and calculate the premium when retrieving the quote detail. This keeps the calculation logic centralised and avoids saving outdated calculated totals.

## Limitation

This simulator uses fixed example prices and a simplified Lifetime Health Cover loading rule.

It does not include every real Australian private health insurance rule, including government rebates, income tiers, Medicare Levy Surcharge calculations, waiting periods, insurer-specific policies, benefit limits, medical underwriting, or policy exclusions.

The calculated values are estimates for educational purposes only.



