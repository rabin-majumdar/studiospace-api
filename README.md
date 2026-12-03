# StudioSpace API

REST API for **StudioSpace**, a peer-to-peer marketplace for booking creative studios. Built with Express, TypeScript and MongoDB, with JWT cookie authentication and double-booking prevention.

## Live Links

- Live Website:https://studiospace-web.vercel.app
- Live API:https://studiospace-api-ten.vercel.app
- Client Repository: https://github.com/rabin-majumdar/studiospace-web
- Server Repository: https://github.com/rabin-majumdar/studiospace-api

## Highlights

- **HTTP-only JWT cookie.** After the client signs in with BetterAuth, `POST /api/auth/session` verifies that session and issues a signed JWT in an HTTP-only, `SameSite=Lax` cookie (`Secure` in production).
- **Protected mutations.** `POST /api/studios`, `PATCH` and `DELETE /api/studios/:id`, and `POST /api/bookings` respond with `401 Unauthorized` when the cookie is missing or invalid.
- **Ownership checks.** Hosts can only update or delete their own studios and only manage bookings for their own studios. The owner is always taken from the token, never from the request body.
- **Double-booking prevention.** A booking is rejected with `409` if its time overlaps a **Confirmed** booking for the same studio and date. The same check runs again when a host confirms a pending request.
- **Validation.** Every request body and query is validated with Zod and returns field-level errors.
- **Search, filter, sort and pagination** on the studio list.
- **Seed script** with realistic studios, hosts and reviews.

## Tech stack

Node.js, Express, TypeScript, MongoDB (official driver), Zod, jsonwebtoken, cookie-parser, cors.

## API overview

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/` | none | Health check |
| POST | `/api/auth/session` | BetterAuth session | Start an API session and set the JWT cookie |
| GET | `/api/auth/me` | cookie | Current user |
| POST | `/api/auth/logout` | none | Clear the cookie |
| GET | `/api/studios` | none | List studios. Query: `category`, `search`, `minPrice`, `maxPrice`, `sort`, `page`, `limit` |
| GET | `/api/studios/mine` | cookie | Studios owned by the current user |
| GET | `/api/studios/:id` | none | Studio details |
| POST | `/api/studios` | cookie | Create a studio |
| PATCH | `/api/studios/:id` | cookie (owner) | Update a studio |
| DELETE | `/api/studios/:id` | cookie (owner) | Delete a studio |
| GET | `/api/bookings/availability` | none | Confirmed slots. Query: `studioId`, `date` |
| GET | `/api/bookings/mine` | cookie | Bookings made by the current user |
| GET | `/api/bookings/host` | cookie | Booking requests for the current user's studios |
| POST | `/api/bookings` | cookie | Create a booking (status `Pending`) |
| PATCH | `/api/bookings/:id/cancel` | cookie (booker) | Cancel a pending booking |
| PATCH | `/api/bookings/:id/status` | cookie (host) | Confirm, complete or cancel a booking |

Allowed status changes: `Pending` to `Confirmed` or `Cancelled`, and `Confirmed` to `Completed` or `Cancelled`.

## Run it locally

You need Node.js 20 or newer and a MongoDB database (MongoDB Atlas works well).

```bash
git clone https://github.com/your-username/your-server-repo.git
cd your-server-repo
npm install
cp .env.example .env   # then fill in the values
npm run seed           # optional: add demo studios, hosts and reviews
npm run dev
```

The API runs on http://localhost:5000.

### Environment variables

| Variable | Description |
| --- | --- |
| `PORT` | Port to listen on (default `5000`) |
| `NODE_ENV` | `development` or `production` |
| `MONGODB_URI` | MongoDB connection string |
| `DB_NAME` | Database name (use the same one as the client) |
| `JWT_SECRET` | Long random secret used to sign the JWT |
| `CLIENT_URL` | Public URL of the client, for example `http://localhost:3000` |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server |
| `npm run seed` | Insert demo data (only replaces earlier seed data) |

## Project structure

```
src/
  config/        Environment and database connection
  middlewares/   verifyToken, error handling
  modules/       auth, studio, booking (routes, controller, service, validation)
  scripts/       Seed script and data
  utils/         ApiError, asyncHandler, currentUser
  app.ts         Express app
  server.ts      Entry point
```