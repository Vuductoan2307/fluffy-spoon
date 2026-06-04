# my-student-app

Simple student CRUD app (MVC) with optional mock mode for testing without a database.

Getting started

1. Copy `.env.example` to `.env` and update database values if you want to use a real MySQL database.

2. Install dependencies:

```powershell
npm install
```

3. Run in mock mode (no DB required):

```powershell
# In PowerShell
$env:USE_MOCK='true'; npm start
```

4. To run the included API tests (mock mode):

```powershell
$env:USE_MOCK='true'; node test/runTests.js
```

5. To run with a real database, set `USE_MOCK=false` in `.env` and fill `DB_*` values, then:

```powershell
npm start
```

Endpoints

- `GET /api/students`
- `POST /api/students` { name, email }
- `PUT /api/students/:id` { name, email }
- `DELETE /api/students/:id`