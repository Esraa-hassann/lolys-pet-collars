# Backend

> NestJS backend for the Loly's Pet Collars application

## Tech Stack

- NestJS
- Prisma ORM
- PostgreSQL
- Jest (for testing)
- Eslint (for code linting)
- Prettier (for code formatting)

## Folder Structure

```
backend/
├── src/
│   ├── common/         # Common utilities, types, and interfaces
│   ├── config/         # Configuration files and providers
│   ├── database/       # Database configuration and Prisma service
│   └── modules/        # Application modules (will contain domain logic)
├── prisma/       # Prisma configuration and schema
└── .env.example  # Environment variables example file
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
# Create .env file from example
copy .env.example .env

# Update database URL with your credentials
# Open .env file in a text editor and update the credentials
```

### 3. Initialize Prisma

```bash
npx prisma init

# Generate Prisma client
npm run prisma:generate

# Apply database schema changes
npm run prisma:dev
```