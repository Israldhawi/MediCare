<<<<<<< HEAD
# MediCare Clinic Appointment System

Full-stack application using React, Express, MongoDB, and Mongoose.

## Run locally

Prerequisites: Node.js 20+ and a MongoDB database.

### Backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and set your MongoDB URI and a long, random `JWT_SECRET`.

```bash
npm run dev
```

### Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend: <http://localhost:5173>
API health: <http://localhost:5000/api/health>

## Appointment privacy and ownership

- Registration and login return a JWT.
- Every appointment API endpoint requires a valid bearer token.
- New appointments are linked to the account ID from the verified JWT. The backend does not trust a patient ID, name, or email supplied by the browser.
- The appointments list, appointment details, edit, and delete operations are all scoped to the signed-in user's account.
- React routes for booking, viewing appointments, editing appointments, and the profile redirect visitors to login when no token is present.
- After login or registration, a visitor is returned to the private page they originally requested.

### Existing appointments created before this update

Older appointment records may not have an owner field. The new application deliberately does not show those unassigned records to any user. A migration utility can associate an old record with an existing account only when `patientEmail` exactly matches that account's email.

1. Back up your MongoDB database first (MongoDB Atlas export or `mongodump`).
2. From the `server` directory, run a dry run:

   ```bash
   npm run migrate:appointment-owners
   ```

3. Review the exact email matches printed by the script. It does not modify data in dry-run mode.
4. Only after reviewing the matches and confirming they are correct, apply them:

   ```bash
   npm run migrate:appointment-owners -- --apply
   ```

Unmatched appointments are left unchanged. The script never deletes appointments and never overwrites an appointment that already has an owner. If an old appointment's email does not match an existing account, review it manually rather than assigning it to a guessed user.

## Seed data

From the `server` directory:

```bash
npm run seed
```

The seed script is non-destructive: it adds demo doctors and clinics only when those collections are empty. It does not delete existing records or create anonymous appointments. Do not use an older `seed.js` that calls `deleteMany()` against a database containing real data.

## API routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile` (JWT required)
- `PUT /api/auth/profile` (JWT required)
- `GET /api/doctors?search=` and `GET /api/doctors/:id`
- `GET /api/appointments` (JWT required; own appointments only)
- `GET /api/appointments/:id` (JWT required; own appointment only)
- `POST /api/appointments` (JWT required)
- `PUT /api/appointments/:id` (JWT required; own appointment only)
- `DELETE /api/appointments/:id` (JWT required; own appointment only)
- Clinic endpoints under `/api/clinics`
- `GET /api/health`

## Tests

```bash
cd client
npm test
npm run build
```
=======
# MediCare
>>>>>>> 6da66f6386a03121d106e2fad19c5e8a3a26d249
