# lolys-pet-collars

> Modular monolith fullstack application for pet collar management system

## Tech Stack

**Backend:**
- NestJS
- Prisma ORM
- PostgreSQL

**Frontend:**
- Next.js (App Router)
- TypeScript

## Project Structure

```
lolys-pet-collars/
├── backend/        # NestJS backend with Prisma
│   ├── src/
│   │   ├── common/         # Common utilities, types, and interfaces
│   │   ├── config/         # Configuration files and providers
│   │   ├── database/       # Database configuration and Prisma service
│   │   └── modules/        # Application modules (will contain domain logic)
│   ├── prisma/       # Prisma configuration and schema
│   └── .env.example  # Environment variables example file
└── frontend/       # Next.js frontend application
    ├── app/          # Next.js App Router components
    ├── components/   # Reusable UI components
    └── services/     # API services and data access layer
```

## Setup Instructions

### 1. Install dependencies

```bash
# Backend (in backend folder)
npm install

# Frontend (in frontend folder)
npm install
```

### 2. Configure environment variables

```bash
# Create .env file from example
cd backend
copy .env.example .env

# Update database URL with your credentials
# Open .env file in a text editor and update the credentials
```

### 3. Initialize Prisma

```bash
# Backend (in backend folder)
npx prisma init

# Generate Prisma client
npm run prisma:generate

# Apply database schema changes
npm run prisma:dev
```

### 4. Start development servers

```bash
# Backend (in backend folder)
npm run start:dev

# Frontend (in frontend folder)
npm run dev
```