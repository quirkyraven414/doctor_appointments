# Library Management System

A full-stack library management system built with NestJS, PostgreSQL, and Sequelize following strict architectural patterns.

## Features

- **User Management**: Support for two user types (regular users and library staff)
- **Books CRUD**: Complete book catalog management (library staff only)
- **Borrowing System**: Track book borrowing and returns with automatic inventory management
- **Header-based Authentication**: Simple userId header validation
- **Role-based Authorization**: Library staff have full access, regular users have limited access
- **Automatic Database Seeding**: Pre-populated with 4 mock users and 5 sample books

## Tech Stack

- **Framework**: NestJS with TypeScript (Strict mode)
- **Database**: PostgreSQL 
- **ORM**: Sequelize with sequelize-typescript
- **Validation**: class-validator & class-transformer
- **Testing**: Jest & Supertest
- **Configuration**: JSON-based config (no .env files)

## Architecture Highlights

- ✅ **No TypeScript enums** - Uses string literal unions and `as const` objects
- ✅ **No magic numbers** - All constants centralized in `src/constants/`
- ✅ **N-Tier Architecture** - Controller, Service, Repository layers with interfaces
- ✅ **Dependency Injection** - NestJS native DI throughout
- ✅ **Global Exception Handling** - Standardized error responses
- ✅ **Response Interceptor** - Standardized success responses
- ✅ **TDD Approach** - Comprehensive test coverage

## Prerequisites

- Docker & Docker Compose (recommended)
- OR Node.js (v18+) & PostgreSQL (v12+) for local development

## Quick Start with Docker (Recommended)

**One command to run everything:**

```bash
./start.sh
```

Or manually:

```bash
docker-compose up --build
```

This will:
- ✅ Start PostgreSQL database
- ✅ Build and start the NestJS application
- ✅ Automatically create tables
- ✅ Application available at `http://localhost:3000`

**Stop the application:**
```bash
docker-compose down
```

**Stop and remove all data:**
```bash
docker-compose down -v
```

## Local Development (Without Docker)

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm

### Setup

1. Install dependencies:
```bash
npm install
```

2. Start PostgreSQL and create database:
```bash
createdb library_system_dev
```

3. Configure database credentials:
```bash
# Update src/config/secrets/config.json
{
  "database": {
    "username": "postgres",
    "password": "your_password"
  }
}
```

4. Run the application:
```bash
npm run start:dev
```

The application will start on `http://localhost:3000` and automatically create database tables.

## Getting Started with API

### Step 1: Create Your First User (No auth required)

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@library.com",
    "userType": "library"
  }'
```

**Save the `id` from the response!** You'll need it for all subsequent requests.

### Step 2: Set Your User ID

```bash
export USER_ID="<id-from-step-1>"
```

### Step 3: Create a Book

```bash
curl -X POST http://localhost:3000/books \
  -H "userid: $USER_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "1984",
    "author": "George Orwell",
    "isbn": "978-0452284234",
    "totalCopies": 3
  }'
```

### Step 4: Create a Regular User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "user"
  }'
```

### Step 5: Borrow a Book

```bash
# Get book ID from Step 3 response
export BOOK_ID="<book-id>"
export BORROWER_ID="<user-id-from-step-4>"

curl -X POST http://localhost:3000/borrowings \
  -H "userid: $USER_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "'"$BORROWER_ID"'",
    "bookId": "'"$BOOK_ID"'"
  }'
```

## API Endpoints

All endpoints require the `userid` header.

### Users

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/users` | Library Staff | List all users |
| GET | `/users/:id` | All | Get user by ID |
| POST | `/users` | Library Staff | Create new user |
| PATCH | `/users/:id` | Library Staff | Update user |
| DELETE | `/users/:id` | Library Staff | Delete user |

### Books

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/books` | All | List all books |
| GET | `/books/:id` | All | Get book by ID |
| POST | `/books` | Library Staff | Create new book |
| PATCH | `/books/:id` | Library Staff | Update book |
| DELETE | `/books/:id` | Library Staff | Delete book |

### Borrowings

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/borrowings` | Library Staff | List all borrowings |
| GET | `/borrowings/:id` | Library Staff | Get borrowing by ID |
| GET | `/borrowings/user/:userId` | Library Staff | Get user's borrowings |
| POST | `/borrowings` | Library Staff | Create borrowing |
| PATCH | `/borrowings/:id/return` | Library Staff | Return book |
| DELETE | `/borrowings/:id` | Library Staff | Delete borrowing |

## API Examples

### Create a User
```bash
curl -X POST http://localhost:3000/users \
  -H "userid: <library-staff-user-id>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "user"
  }'
```

### List All Books
```bash
curl -X GET http://localhost:3000/books \
  -H "userid: <any-user-id>"
```

### Create a Book (Library Staff Only)
```bash
curl -X POST http://localhost:3000/books \
  -H "userid: <library-staff-user-id>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Book",
    "author": "Author Name",
    "isbn": "978-1234567890",
    "totalCopies": 5
  }'
```

### Borrow a Book (Library Staff Only)
```bash
curl -X POST http://localhost:3000/borrowings \
  -H "userid: <library-staff-user-id>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "<user-id>",
    "bookId": "<book-id>"
  }'
```

### Return a Book (Library Staff Only)
```bash
curl -X PATCH http://localhost:3000/borrowings/<borrowing-id>/return \
  -H "userid: <library-staff-user-id>"
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "code": "ERROR_CODE",
    "details": null
  }
}
```

## Testing

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

## Project Structure

```
src/
├── common/              # Shared utilities
│   ├── decorators/      # Custom decorators
│   ├── filters/         # Exception filters
│   ├── guards/          # Auth guards
│   └── interceptors/    # Response interceptors
├── config/              # Configuration management
├── constants/           # Centralized constants
├── database/            # Database setup and seeders
├── users/               # Users module
├── books/               # Books module
├── borrowings/          # Borrowings module
└── main.ts              # Application entry point
```

## Configuration

The application uses JSON-based configuration instead of .env files:

- `src/config/development-config.json` - Development settings
- `src/config/staging-config.json` - Staging settings
- `src/config/production-config.json` - Production settings
- `src/config/secrets/config.json` - Secret credentials (gitignored)

Set `NODE_ENV` to switch between environments:
```bash
NODE_ENV=production npm start
```

## Coding Standards

This project follows strict coding standards:

- No TypeScript `enum` usage
- No magic numbers or hardcoded strings
- All layers implement corresponding interfaces
- Structured logging (no console.log)
- TDD approach with comprehensive tests
- Centralized constants and error messages

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
