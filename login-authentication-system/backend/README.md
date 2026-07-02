# Login Authentication System Backend

This backend is a beginner-friendly authentication API for a login and signup frontend. It uses Node.js, Express, MySQL, bcrypt, JWT, and dotenv.

## Features

- User registration with validation
- Password hashing with bcrypt
- User login with JWT
- Protected profile route
- Clean folder structure for learning

## Folder Structure

```text
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── database/
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Technologies Used

- Node.js
- Express.js
- MySQL
- mysql2
- bcrypt
- jsonwebtoken
- dotenv
- cors

## Installation

1. Open the backend folder.
2. Create a .env file from .env.example.
3. Install dependencies.
4. Create your MySQL database and import the schema.
5. Start the server.

## MySQL Setup

1. Open MySQL and create a database.
2. Import the SQL file from backend/database/schema.sql.
3. Make sure the database name matches the one in your .env file.

## API Endpoints

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile

## Authentication Flow

1. The user registers with name, email, and password.
2. The password is hashed before saving.
3. The user logs in with email and password.
4. The server returns a JWT token.
5. The frontend stores the token and sends it in the Authorization header for protected routes.

## Future Improvements

- Add email verification
- Add password reset
- Add refresh tokens
- Add frontend form integration
