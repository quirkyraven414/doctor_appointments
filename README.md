# Doctor Appointment System

A NestJS-based doctor appointment booking system with PostgreSQL database.

## Features

- **Doctors Management**: CRUD operations for doctors
- **Doctor Slots**: Automatic slot generation based on availability (30-minute intervals)
- **Bookings**: Book, track, and manage appointments with status workflow

## Tech Stack

- **Framework**: NestJS 10 with TypeScript (Strict mode)
- **Database**: PostgreSQL 16
- **ORM**: Sequelize with sequelize-typescript
- **Validation**: class-validator & class-transformer
- **Containerization**: Docker & Docker Compose

## Quick Start

### Using Docker (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker logs doctor_appointment_app -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

The application will be available at `http://localhost:3000`

### Local Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Start development server
npm run start:dev

# Run tests
npm test
```

**Note**: For local development, ensure PostgreSQL is running on `localhost:5432` with database `doctor_appointment_dev`.

## API Endpoints

### 1. Doctors

#### List All Doctors
```bash
curl http://localhost:3000/doctors
```

#### Get Doctor by ID
```bash
curl http://localhost:3000/doctors/{doctorId}
```

#### Create Doctor
```bash
curl -X POST http://localhost:3000/doctors \
  -H "Content-Type: application/json" \
  -d '{
    "doctorName": "Dr. John Smith",
    "doctorAvailability": "Mon-Fri 9AM-5PM"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "doctorName": "Dr. John Smith",
    "doctorAvailability": "Mon-Fri 9AM-5PM",
    "createdAt": "2026-08-14T12:00:00.000Z",
    "updatedAt": "2026-08-14T12:00:00.000Z"
  }
}
```

### 2. Doctor Slots

#### List All Slots
```bash
curl http://localhost:3000/doctor-slots
```

#### Get Slots for a Doctor
```bash
curl http://localhost:3000/doctor-slots/doctor/{doctorId}
```

#### Generate Slots (30-minute intervals)
```bash
curl -X POST http://localhost:3000/doctor-slots/generate \
  -H "Content-Type: application/json" \
  -d '{
    "doctorId": "doctor-uuid-here",
    "date": "2026-08-14",
    "startTime": "09:00",
    "endTime": "17:00"
  }'
```

**This will create slots:**
- 09:00 - 09:30
- 09:30 - 10:00
- 10:00 - 10:30
- ... (every 30 minutes until 17:00)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "doctorId": "doctor-uuid",
      "date": "2026-08-14",
      "startTime": "09:00",
      "endTime": "09:30",
      "slotStatus": "AVAILABLE",
      "isActive": true,
      "doctor": {
        "id": "doctor-uuid",
        "doctorName": "Dr. John Smith"
      }
    }
  ]
}
```

#### Create Single Slot
```bash
curl -X POST http://localhost:3000/doctor-slots \
  -H "Content-Type: application/json" \
  -d '{
    "doctorId": "doctor-uuid-here",
    "date": "2026-08-14",
    "isActive": true
  }'
```

### 3. Bookings

#### List All Bookings
```bash
curl http://localhost:3000/bookings
```

#### Get Booking by ID
```bash
curl http://localhost:3000/bookings/{bookingId}
```

#### Create Booking
```bash
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "slotId": "slot-uuid-here"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "userId": "user-123",
    "slotId": "slot-uuid",
    "bookingStatus": "INITIATED",
    "slot": {
      "id": "slot-uuid",
      "date": "2026-08-14",
      "startTime": "09:00",
      "endTime": "09:30",
      "slotStatus": "BOOKED",
      "doctor": {
        "doctorName": "Dr. John Smith"
      }
    }
  }
}
```

#### Update Booking Status
```bash
# Update to INPROCESS
curl -X PATCH http://localhost:3000/bookings/{bookingId}/status/INPROCESS

# Update to BOOKED
curl -X PATCH http://localhost:3000/bookings/{bookingId}/status/BOOKED

# Cancel booking
curl -X PATCH http://localhost:3000/bookings/{bookingId}/status/CANCELLED
```

## Booking Status Workflow

```
INITIATED → INPROCESS → BOOKED
     ↓           ↓          ↓
  CANCELLED  CANCELLED  CANCELLED
```

- **INITIATED**: Booking created
- **INPROCESS**: Booking being processed
- **BOOKED**: Booking confirmed
- **CANCELLED**: Booking cancelled (slot becomes available again)

## Slot Status

- **AVAILABLE**: Slot is free for booking
- **BOOKED**: Slot is booked
- **BLOCKED**: Slot is blocked by admin

## Database Schema

### Doctors Table
```sql
- id (UUID, PK)
- doctorName (VARCHAR)
- doctorAvailability (VARCHAR)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

### Doctor Slots Table
```sql
- id (UUID, PK)
- doctorId (UUID, FK → doctors.id)
- date (DATE)
- startTime (VARCHAR)
- endTime (VARCHAR)
- slotStatus (VARCHAR: AVAILABLE|BOOKED|BLOCKED)
- isActive (BOOLEAN)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

### Bookings Table
```sql
- id (UUID, PK)
- userId (VARCHAR)
- slotId (UUID, FK → doctor_slots.id)
- bookingStatus (VARCHAR: INITIATED|INPROCESS|BOOKED|CANCELLED)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

## Configuration

Configuration is file-based (no `.env` files):

- `src/config/development-config.json` - Local development
- `src/config/docker-config.json` - Docker environment
- `src/config/secrets/config.json` - Database credentials (git-ignored)

## Project Structure

```
src/
├── config/              # Configuration files
├── constants/           # Constants (no enums, using literal unions)
├── common/
│   ├── filters/        # Global exception filter
│   └── interceptors/   # Response interceptor
├── database/           # Database providers
├── doctors/            # Doctors module
│   ├── models/
│   ├── dto/
│   ├── doctors.controller.ts
│   ├── doctors.service.ts
│   └── doctors.providers.ts
├── doctor-slots/       # Slots module
└── bookings/          # Bookings module
```

## Development Guidelines

- **No TypeScript `enum`**: Use string literal unions and `as const`
- **No magic numbers**: All constants centralized in `src/constants/`
- **Strict TypeScript**: No `any`, no `ts-ignore`
- **Validation**: All DTOs use `class-validator`
- **Logging**: Use NestJS Logger (no `console.log`)
- **Error Handling**: Global exception filter with standardized responses

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov
```

## License

MIT
