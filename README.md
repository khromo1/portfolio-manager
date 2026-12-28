# Assignment 3: API and Database Integration with PostgreSQL

**Name:** Temirlan Tynybekov  
**Group:** SE-2514  

## Project Overview
This project extends the Express.js REST API from Assignment 2 by replacing in-memory/JSON storage with a PostgreSQL database (`portfolio_db`). It maintains an MVC architecture (`routes`, `controllers`, `models`), uses a shared `pg.Pool` connection in `config/db.js`, parameterized SQL queries (`$1`, `$2`, ...), request validation middleware (`validateProfile.js`), logging middleware (`logger.js`), and centralized error handling.

## Setup Instructions
1. Install dependencies:
   ```powershell
   npm install pg dotenv
   ```
2. Create the PostgreSQL database `portfolio_db`.
3. Copy `.env.example` to `.env` and fill in your local PostgreSQL credentials:
   ```env
   PGHOST=localhost
   PGPORT=5432
   PGDATABASE=portfolio_db
   PGUSER=postgres
   PGPASSWORD=your_password_here
   PORT=3000
   ```
4. Run the SQL scripts to create and seed the `profiles` table:
   ```powershell
   psql -U postgres -d portfolio_db -f database/schema.sql
   psql -U postgres -d portfolio_db -f database/seed.sql
   ```
5. Verify the table rows:
   ```powershell
   psql -U postgres -d portfolio_db -c "SELECT * FROM profiles ORDER BY id;"
   ```
6. Start the server:
   ```powershell
   node app.js
   ```

## API Endpoints

| Method | Endpoint | Description | Expected Status |
| :--- | :--- | :--- | :--- |
| GET | `/api/profiles` | List all profiles (supports `?title=` filter) | `200 OK` |
| GET | `/api/profiles/:id` | Get a single profile by ID | `200 OK` / `400` / `404` |
| POST | `/api/profiles` | Create a new profile | `201 Created` / `400` / `409` |
| PUT | `/api/profiles/:id` | Update an existing profile by ID | `200 OK` / `400` / `404` / `409` |
| DELETE | `/api/profiles/:id` | Delete a profile by ID | `204 No Content` / `400` / `404` |

## Postman Test Results

| # | Request | Expected Result | Actual Result |
| :--- | :--- | :--- | :--- |
| 1 | `GET /api/profiles` | `200 OK`, 3 seeded profiles | `200 OK`, 3 profiles returned |
| 2 | `GET /api/profiles?title=developer` | `200 OK`, 2 developer profiles | `200 OK`, Backend & Frontend Developers |
| 3 | `GET /api/profiles?title=architect` | `200 OK`, `[]` | `200 OK`, `[]` |
| 4 | `POST /api/profiles` (Dana) | `201 Created` with new ID | `201 Created`, ID `4` |
| 5 | `POST /api/profiles` (duplicate email) | `409 Conflict` | `409 Conflict`, duplicate email error |
| 6 | `POST /api/profiles` (missing `name`) | `400 Bad Request` | `400 Bad Request`, validation error |
| 7 | `DELETE /api/profiles/4` | `404 Not Found` (if already deleted/missing) | `404 Not Found`, Profile with ID 4 not found |
| 8 | `DELETE /api/profiles/3` | `204 No Content`, empty body | `204 No Content`, empty body |

## Screenshots

### Step 1: GET All Profiles (`200 OK`)
![GET All Profiles](screenshots/03-get-profiles.png)

### Step 2: GET Profiles Filtered by Title (`?title=developer`)
![GET Filter Developer](screenshots/04-get-filter-developer.png)

### Step 3: GET Profiles Filtered by Non-Matching Title (`?title=architect`)
![GET Filter Empty](screenshots/05-get-filter-empty.png)

### Step 4: POST Create Profile — Dana (`201 Created`)
![POST Create Dana](screenshots/06-post-create-dana.png)

### Step 5: POST Duplicate Email (`409 Conflict`)
![POST Duplicate Email](screenshots/07-post-duplicate-409.png)

### Step 6: POST Missing Required Field `name` (`400 Bad Request`)
![POST Missing Name](screenshots/08-post-missing-name-400.png)

### Step 7: DELETE Non-Existent Profile (`404 Not Found`)
![DELETE Not Found](screenshots/09-delete-not-found-404.png)

### Step 8: DELETE Profile (`204 No Content`)
![DELETE Profile](screenshots/10-delete-profile-204.png)

## Reflection on Persistence and Issue Resolved
Moving from an in-memory array/JSON file to PostgreSQL ensures that all created and updated profiles persist on disk even after stopping and restarting the Node.js server. Because the Express app reads and writes exclusively through the shared `pg.Pool`, application state is reliably managed by PostgreSQL rather than the Node.js process.

**Issue resolved:** During local setup on Windows, `psql` was not recognized in PowerShell because the PostgreSQL `bin` directory (`D:\Programs\...`) was not in `PATH`. Resolving the full path to `psql.exe` (and using pgAdmin 4 Query Tool) allowed executing `database/schema.sql` and `database/seed.sql` cleanly, after which the server connected to `portfolio_db` on startup.