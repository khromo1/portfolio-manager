# Assignment 2: Personal Portfolio Management System (Express.js)

**Student:** Temirlan Tynybekov

**Group:** *(укажите вашу группу, например, SE-2401)*

**Repository:** `https://github.com/khromo1/portfolio-manager`

## Objective

Develop a backend application using **Node.js** and **Express.js** for managing personal portfolio information. The main focus of this assignment is to implement **MVC architecture**, modular routing (`express.Router()`), controllers, models, custom middleware (logging & validation), and centralized error handling. No frontend is required; all endpoints are tested via **Postman**.

## Project Setup

1. Initialize the Node.js project:

   ```bash
   npm init -y
   ```

2. Install Express:

   ```bash
   npm install express
   ```

3. Run the server (listens on port `3000`):

   ```bash
   node app.js
   ```

   Output:

   ```text
   Server running at http://localhost:3000
   ```

## Project Structure (MVC Architecture)

```text
portfolio/
├── controllers/
│   └── profileController.js   # Request handling, HTTP responses
├── middleware/
│   ├── logger.js              # Custom request logger
│   └── validateProfile.js     # Input validation middleware (400 Bad Request)
├── models/
│   └── profileModel.js        # Data management (in-memory array / JSON)
├── routes/
│   └── profileRoutes.js       # Modular Express Router (/api/profiles)
├── app.js                     # Express app, middleware & centralized error handling
├── package.json
└── README.md
```

* **Model (`models/`)** manages portfolio data separately from HTTP logic.
* **Controller (`controllers/`)** processes requests, interacts with the model, and returns JSON responses with appropriate status codes.
* **Routes (`routes/profileRoutes.js`)** defines endpoints using `express.Router()` and maps them to controller methods.
* **Middleware (`middleware/`)** logs incoming requests and validates required fields (`name`, `email`, `title`, `bio`) and email format before creating/updating profiles.
* **Error Handling (`app.js`)** includes a `404` handler for unknown routes and a centralized error-handling middleware for malformed JSON (`400`) and unexpected server errors (`500`).

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID |
| `POST` | `/api/profiles` | Create a new profile (validated) |
| `PUT` | `/api/profiles/:id` | Update an existing profile (validated) |
| `DELETE` | `/api/profiles/:id` | Delete a profile by ID |
| `GET` | `/api/test-error` | Trigger a test `500` error to verify error middleware |

## Postman Testing & Screenshots

> **Примечание:** сохраните прикреплённые скриншоты в папку `screenshots/` с именами файлов, указанными ниже (или подставьте свои имена файлов в GitHub).

### 1. Retrieve All Profiles (`GET /api/profiles`) — `200 OK`

Returns the list of all profiles stored in the system.

![GET all profiles](screenshots/get-all-profiles.png)

### 2. Retrieve Profile by ID (`GET /api/profiles/2`) — `200 OK`

Retrieves the specific profile with `id: 2`.

![GET profile by ID](screenshots/get-profile-by-id.png)

### 3. Update Profile (`PUT /api/profiles/2`) — `200 OK`

Updates the profile with `id: 2` after passing `validateProfile` middleware and returns the updated object.

![PUT update profile](screenshots/put-update-profile.png)

### 4. Delete Profile (`DELETE /api/profiles/1`) — `200 OK`

Deletes the profile with `id: 1` and returns a confirmation message.

![DELETE profile](screenshots/delete-profile.png)

### 5. Verify Profiles List After Deletion (`GET /api/profiles`) — `200 OK`

Confirms that profile `id: 1` was removed and only profile `id: 2` remains.

![GET profiles after deletion](screenshots/get-profiles-after-delete.png)

### 6. Delete Nonexistent Profile (`DELETE /api/profiles/1`) — `404 Not Found`

Attempting to delete an already removed profile returns `404 Not Found` with a clear JSON error.

![DELETE nonexistent profile](screenshots/delete-not-found.png)

### 7. Invalid Email Validation (`POST /api/profiles`) — `400 Bad Request`

Submitting a profile with an invalid email triggers `validateProfile` and returns `400 Bad Request`.

![POST invalid email](screenshots/post-invalid-email.png)

### 8. Missing Required Fields Validation (`POST /api/profiles`) — `400 Bad Request`

Submitting an empty or incomplete body returns `400 Bad Request` listing all missing required fields.

![POST missing required fields](screenshots/post-missing-fields.png)

### 9. Get Nonexistent Profile ID (`GET /api/profiles/12378129837`) — `404 Not Found`

Requesting a profile with a nonexistent ID returns `404 Not Found`.

![GET nonexistent profile](screenshots/get-not-found.png)

### 10. Unknown Route (`GET /api/unknown`) — `404 Not Found`

Requesting an unregistered endpoint is caught by the 404 middleware in `app.js`.

![GET unknown route](screenshots/get-unknown-route.png)

### 11. Centralized Server Error Handling (`GET /api/test-error`) — `500 Internal Server Error`

Verifies that unhandled server errors are caught centrally and returned as structured JSON without crashing the server.

![GET test error 500](screenshots/get-test-error.png)

## Work Process & Summary

During this assignment, I built a modular backend API using Node.js and Express.js following the MVC pattern:

* Separated data access (`models/`), business logic (`controllers/`), routing (`routes/profileRoutes.js`), and cross-cutting concerns (`middleware/`).
* Configured `express.json()`, a custom logger, and input validation middleware (`validateProfile.js`).
* Added centralized error handling in `app.js` for malformed JSON (`400`), unknown routes (`404`), and internal server errors (`500`).
* Debugged runtime issues encountered during development (such as fixing a handler import typo `profileModel.remove` → `profileController.remove` in `routes/profileRoutes.js` and variable typos `fields` → `field` and `mody` → `body` in `middleware/validateProfile.js`).
* Verified all CRUD endpoints and error scenarios using Postman.