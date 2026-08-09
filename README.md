# Slotify

Slotify is a REST API for booking time slots. Users can register, log in, browse available slots, book them, and cancel their own bookings. Built with Node.js, Express, and MongoDB, with JWT-based authentication protecting all write operations.

Repository: [barotprerak71252-hue/slotify](https://github.com/barotprerak71252-hue/slotify)


**Live API:** https://slotify-u619.onrender.com

## Features

- User registration and login with hashed passwords (bcrypt)
- JWT authentication with 7-day token expiry
- Protected routes via `Authorization: Bearer <token>` header
- Create, view, update, and delete time slots
- Book and cancel slots, with ownership/admin-only cancellation rules
- Prevents double-booking an already-booked slot
- Filter slots by availability (`?available=true`)
- Conflict detection — rejects new slots that overlap an existing slot on the same date (`409 Conflict`)
- View all bookings made by the currently logged-in user

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB with Mongoose
- **Auth:** JSON Web Tokens (`jsonwebtoken`), password hashing with `bcryptjs`
- **Environment config:** `dotenv`
- **Testing tool used during development:** Postman

## Project Structure

```
slotify/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # register, login, getMe
│   └── slotController.js  # slot CRUD, booking, cancellation
├── middleware/
│   └── authMiddleware.js  # JWT verification (protect)
├── models/
│   ├── User.js
│   └── Slot.js
├── routes/
│   ├── authRoutes.js
│   ├── slotRoutes.js
│   └── bookingRoutes.js
├── index.js                # app entry point
├── .env                     # environment variables (not committed)
└── .gitignore
```

## Running Locally

### Prerequisites
- Node.js installed
- A MongoDB connection string (local MongoDB or a MongoDB Atlas cluster)

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/barotprerak71252-hue/slotify.git
   cd slotify
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_long_random_secret_string
   ```

4. Start the server:
   ```bash
   node index.js
   ```

   The API will be running at `http://localhost:3000`.

## Authentication

Protected routes require an `Authorization` header with a Bearer token, obtained from `POST /auth/login`:

```
Authorization: Bearer <your_token_here>
```

Tokens expire after 7 days.

## API Endpoints

### Auth

#### `POST /auth/register`
Register a new user.

**Request body:**
```json
{
  "name": "Prerak",
  "email": "prerak@gmail.com",
  "password": "password123"
}
```

**Response `201 Created`:**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "6a68573e215a6c61eab593c3",
    "name": "Prerak",
    "email": "prerak@gmail.com",
    "role": "user",
    "createdAt": "2026-07-28T07:16:14.198Z",
    "updatedAt": "2026-07-28T07:16:14.198Z"
  }
}
```

---

#### `POST /auth/login`
Log in and receive a JWT.

**Request body:**
```json
{
  "email": "prerak@gmail.com",
  "password": "password123"
}
```

**Response `200 OK`:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6a68573e215a6c61eab593c3",
    "name": "Prerak",
    "email": "prerak@gmail.com"
  }
}
```

---

#### `GET /auth/me` 🔒
Return the currently logged-in user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response `200 OK`:**
```json
{
  "user": {
    "_id": "6a68573e215a6c61eab593c3",
    "name": "Prerak",
    "email": "prerak@gmail.com",
    "createdAt": "2026-07-28T07:16:14.198Z",
    "updatedAt": "2026-07-28T07:16:14.198Z"
  }
}
```

**Response `401 Unauthorized`** (missing/invalid token):
```json
{ "message": "Access denied. No token provided." }
```

---

### Slots

#### `GET /slots`
Return all slots. Public — no token required.

**Optional query parameter:** `available=true` — returns only unbooked slots.

**Examples:**
```
GET /slots
GET /slots?available=true
```

**Response `200 OK`:**
```json
[
  {
    "_id": "6a7846a9af720cb3d6cce313",
    "date": "2026-08-06",
    "time": "09:00",
    "duration": 30,
    "isBooked": false,
    "bookedBy": null,
    "createdAt": "2026-08-09T09:21:45.573Z"
  }
]
```

---

#### `GET /slots/:id`
Return a single slot by ID. Public.

**Response `200 OK`:** a single slot object.
**Response `404 Not Found`:**
```json
{ "message": "Slot not found" }
```

---

#### `POST /slots` 🔒
Create a new slot. Rejects overlapping slots on the same date.

**Headers:** `Authorization: Bearer <token>`

**Request body:**
```json
{
  "date": "2026-08-11",
  "time": "10:00",
  "duration": 30
}
```

**Response `201 Created`:** the created slot object.

**Response `409 Conflict`** (overlaps an existing slot on the same date):
```json
{ "message": "Slot conflicts with an existing slot on this date" }
```

**Response `400 Bad Request`** (missing fields):
```json
{ "message": "Missing required fields" }
```

---

#### `PUT /slots/:id` 🔒
Update a slot's details.

**Headers:** `Authorization: Bearer <token>`

**Request body:** any subset of slot fields to update.

**Response `200 OK`:** the updated slot object.

---

#### `DELETE /slots/:id` 🔒
Delete a slot.

**Headers:** `Authorization: Bearer <token>`

**Response `200 OK`:**
```json
{ "message": "Slot deleted successfully" }
```

---

#### `POST /slots/:id/book` 🔒
Book a slot. Fails if the slot is already booked.

**Headers:** `Authorization: Bearer <token>`

**Response `200 OK`:**
```json
{
  "message": "Slot booked successfully",
  "slot": {
    "_id": "6a6daf25878ff56215402886",
    "date": "2026-08-05",
    "time": "14:00",
    "duration": 30,
    "isBooked": true,
    "bookedBy": "6a68573e215a6c61eab593c3"
  }
}
```

**Response `400 Bad Request`** (already booked):
```json
{ "message": "Slot is already booked" }
```

**Response `404 Not Found`:**
```json
{ "message": "Slot not found" }
```

---

#### `POST /slots/:id/cancel` 🔒
Cancel a booking. Only the user who booked the slot, or an admin, can cancel it.

**Headers:** `Authorization: Bearer <token>`

**Response `200 OK`:**
```json
{
  "message": "Booking cancelled successfully",
  "slot": {
    "_id": "6a6daf25878ff56215402886",
    "isBooked": false,
    "bookedBy": null
  }
}
```

**Response `403 Forbidden`** (not the owner or an admin):
```json
{ "message": "Not authorized to cancel this booking" }
```

**Response `400 Bad Request`** (slot isn't currently booked):
```json
{ "message": "Slot is not currently booked" }
```

---

### Bookings

#### `GET /bookings/me` 🔒
Return all slots booked by the currently logged-in user.

**Headers:** `Authorization: Bearer <token>`

**Response `200 OK`:**
```json
[
  {
    "_id": "6a6daf25878ff56215402886",
    "date": "2026-08-05",
    "time": "14:00",
    "duration": 30,
    "isBooked": true,
    "bookedBy": "6a68573e215a6c61eab593c3"
  }
]
```

**Response `401 Unauthorized`** (no token):
```json
{ "message": "Access denied. No token provided." }
```

## Environment Variables

| Variable      | Description                              |
|---------------|-------------------------------------------|
| `MONGO_URI`   | MongoDB connection string                 |
| `JWT_SECRET`  | Secret used to sign and verify JWTs       |

## License

This project was built as a learning project and is provided as-is.


**Live API:** https://slotify-u619.onrender.com
