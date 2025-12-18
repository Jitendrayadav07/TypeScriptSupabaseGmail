# Node.js + TypeScript + Supabase + Google OAuth Backend

A production-ready backend boilerplate implementing Google Sign-In with Passport.js, storing users in Supabase, and issuing JWT access tokens.

## Features

- **TypeScript**: Typed codebase for better developer experience and safety.
- **Express.js**: Fast, unopinionated web framework.
- **Supabase**: PostgreSQL database integration using the Supabase JS client.
- **Google OAuth 2.0**: Secure authentication via Passport.js.
- **JWT**: Stateless session management with JSON Web Tokens.
- **Middleware**: Protected routes and global error handling.

## Prerequisites

- Node.js (v14+)
- npm or yarn
- A Supabase Project
- A Google Cloud Project with OAuth 2.0 Credentials

## Setup Instructions

### 1. Clone and Install
```bash
git clone <repo_url>
cd <repo_name>
npm install
```

### 2. Environment Variables
Copy the example environment file and fill in your credentials:
```bash
cp .env.example .env
```
Edit `.env` with your actual values:
- `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY`: From Supabase Project Settings > API.
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: From Google Cloud Console > APIs & Services > Credentials.
- `JWT_SECRET`: Generate a strong random string.

### 3. Database Setup
Run the SQL queries found in `schema.sql` in your Supabase SQL Editor to create the `users` table.

### 4. Running the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Build:**
```bash
npm run build
npm start
```

## API Endpoints

### Authentication
- `GET /auth/google`: Initiates Google OAuth flow.
- `GET /auth/google/callback`: Callback URL for Google. Returns JWT and user data.
- `GET /auth/profile`: (Protected) Returns the current user's profile. Requires `Authorization: Bearer <token>` header.

## Project Structure
```
src/
├── config/         # Configuration (Passport, Supabase)
├── controllers/    # Route handlers
├── middleware/     # Custom middleware (Auth, Error)
├── routes/         # Route definitions
├── services/       # Business logic
├── types/          # TypeScript interfaces
├── utils/          # Utilities (AppError)
├── app.ts          # App setup
└── index.ts        # Entry point
```
