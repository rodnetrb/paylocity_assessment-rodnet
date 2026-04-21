## Modular structure project

PYLCTY_ASSESSMENT-RODNET
.
├── playwright.config.ts
├── .env.example
├── src
│   ├── api
│   │   └── benefitsApiClient.ts
│   ├── config
│   │   └── env.ts
│   ├── types
│   │   └── employee.ts
│   ├── ui
│   │   └── pages
│   │       ├── benefitsPage.ts
│   │       └── loginPage.ts
│   └── utils
│       ├── benefitsCalculator.ts
│       └── dataFactory.ts
└── tests
    ├── api
    │   └── benefits.api.spec.ts
    └── ui
        └── benefits.ui.spec.ts



## Brief explanation standard usage:

- **Page Object Model** (`src/ui/pages`): locators y UI actions.
- **API Client** (`src/api`): headers, endpoints y verb HTTP.
- **Type Definitions** (`src/types`): contracts of payloads/responses.
- **Helper Utilities** (`src/utils`): reusable logic (calc and test data).
- **`env.ts` + `.env`**: sensitive configuration separated from code.
- **Config per project** (`playwright.config.ts`): UI/API in a single suite.



## Initial Coverage

Exhaustive, functional and escencial test:

- **Functional**
  - API: Employee creation and data validation .
  - UI: Login y Employee creation.
- **Boundaries**
  - Business calc according paycheck and deductions 
- **Negative**
  - API: invalid payload 
  - UI: Invalid login sys fedback.
  - UI: Required fields
- **Salary, Gross Pay, Benefits Cost mutability check (bug detection)**
  - API: Test GET, POST, DELETE, PUT
- **Non-functional (basic)**
  - API: Performance



****************   INSTRUCTIONS   ********************


  ## Execution

NOTE: Make sure have Playwright and Node latest installed

'''
npm install
npx playwright install
npm run pw:test
npm run pw:test:ui
npm run pw:test:api

'''

OR 

'''
npx playwright test 

''' 

AFTER Test finished

'''
npx playwright show-report

'''