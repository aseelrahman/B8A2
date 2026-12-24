# 🎉 EventHive API

EventHive is a backend API for managing community events and booking tickets. Organizers create and manage events. Users browse events, book tickets and cancel their bookings. Available seats are updated automatically.

- **Live URL:** https://l2b8a2.vercel.app
- **GitHub Repo:** https://github.com/aseelrahman/B8A2
- **Interview Video:** https://drive.google.com/drive/folders/1cB1G7YS36O7avk9dJhLFfYeCEzNDJn4a?usp=drive_link

## Features

- Signup and login with JWT authentication
- Two roles: `attendee` and `organizer`
- Create, update, delete and search events
- Ticket booking with seat checks and automatic price calculation
- Booking history and cancellation, with seats given back
- Central error handling with a custom `AppError` class

## Tech Stack

Node.js 24, TypeScript, Express 5, PostgreSQL (`pg` with raw SQL), bcryptjs, jsonwebtoken, tsup, Vercel

## Setup

```bash
git clone https://github.com/aseelrahman/B8A2.git
cd B8A2
npm install
```

Create a `.env` file in the project root (see `.env.example`):

```env
PORT=5005
DATABASE_URL=postgresql://user:password@host/database
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Run the project:

```bash
npm run dev      # development
npm run build    # build into dist/
npm start        # run the build
```

The database tables are created automatically when the server starts.

## Database Tables

- **users:** id, name, email, password (hashed), role, created_at, updated_at
- **events:** id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at
- **bookings:** id, event_id, attendee_id, tickets_booked, total_price, status, created_at, updated_at

## API Endpoints

| # | Method | Endpoint | Access |
|---|---|---|---|
| 1 | POST | `/api/v1/auth/signup` | Public |
| 2 | POST | `/api/v1/auth/login` | Public |
| 3 | POST | `/api/v1/events` | Organizer |
| 4 | GET | `/api/v1/events` | Public |
| 5 | GET | `/api/v1/events/:id` | Public |
| 6 | PATCH | `/api/v1/events/:id` | Event owner |
| 7 | DELETE | `/api/v1/events/:id` | Event owner |
| 8 | POST | `/api/v1/bookings` | Logged-in user |
| 9 | GET | `/api/v1/bookings` | Logged-in user |
| 10 | PATCH | `/api/v1/bookings/:id/cancel` | Booking owner |

Protected endpoints need this header (the token without `Bearer` also works):

```
Authorization: Bearer <JWT_TOKEN>
```

### Response Format

Success:

```json
{ "success": true, "message": "Operation description", "data": {} }
```

Error (`errors` is included for validation errors):

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [{ "field": "tickets_booked", "message": "Must be at least 1" }]
}
```

### 1. Signup: `POST /api/v1/auth/signup`

`role` is optional and defaults to `attendee`.

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

Returns `201` with the new user, without the password. Errors: `400`, `409` email already registered.

### 2. Login: `POST /api/v1/auth/login`

```json
{ "email": "sarah@eventhive.com", "password": "securePassword123" }
```

Returns `200` with `token` and `user`. Errors: `400`, `401` invalid email or password.

### 3. Create Event: `POST /api/v1/events`

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2027-02-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.0
}
```

Returns `201` with the new event. Errors: `400`, `401`, `403` not an organizer.

### 4. Get All Events: `GET /api/v1/events`

Returns `200` with all events, newest first. Use `?search=typescript` to search the title and description.

### 5. Get Single Event: `GET /api/v1/events/:id`

Returns `200` with the event and its `organizer` (id, name, email). Errors: `400` invalid id, `404`.

### 6. Update Event: `PATCH /api/v1/events/:id`

Send at least one of: `title`, `description`, `category`, `date`, `location`, `total_seats`, `price`.

```json
{ "title": "TypeScript Masterclass", "total_seats": 60 }
```

Returns `200` with the updated event. Changing `total_seats` also updates `available_seats`. Errors: `400` invalid data or seats below tickets sold, `401`, `403`, `404`.

### 7. Delete Event: `DELETE /api/v1/events/:id`

Returns `200` with `"data": null`. Errors: `400` event has confirmed bookings, `401`, `403`, `404`.

### 8. Book Tickets: `POST /api/v1/bookings`

```json
{ "event_id": 1, "tickets_booked": 2 }
```

Returns `201`:

```json
{
  "success": true,
  "message": "Tickets booked successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "confirmed",
    "created_at": "2026-12-15T11:15:00.000Z",
    "updated_at": "2026-12-15T11:15:00.000Z"
  }
}
```

Errors: `400` not enough seats or event already passed, `401`, `403` booking your own event, `404`.

### 9. Get My Bookings: `GET /api/v1/bookings`

Returns `200` with the user's own bookings, newest first. Each one includes an `event` object (id, title, date, location). Errors: `401`.

### 10. Cancel Booking: `PATCH /api/v1/bookings/:id/cancel`

Returns `200` with the cancelled booking and gives the seats back. Errors: `400` invalid id or event already passed, `401`, `403`, `404`, `409` already cancelled.

## Author

Aseel Rahman
