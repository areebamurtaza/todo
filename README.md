# Advanced User Task Management System

An enterprise-grade Task Management application built with Next.js (App Router), Prisma 7, and PostgreSQL. This project establishes a robust relational database layer, transactional business logic validation rules, and a fully interactive frontend dashboard matrix.

## Features

### Backend API Capabilities
- **User Ecosystem**: Dedicated API endpoints to register profiles and fetch existing users.
- **Relational Data Ingestion**: Create tasks and assign them directly to registered database entities.
- **Eager Loading Integrations**: Fetch tasks coupled with complete user details via SQL relation joins.
- **Deep Data Retrieval**: Retrieve a single user along with all corresponding assigned tasks.
- **Mutations**: Fully implemented relational data update (PUT) and deletion (DELETE) engines.

### Advanced Business Logic & Error Control
- **Presence Validation**: Enforces full names and email strings for user profiles, and titles for tasks.
- **Constraint Handling**: Guarantees email uniqueness via native database check lookups.
- **Integrity Management**: Rejects tasks mapped to missing, faulty, or deleted user IDs.
- **Standardized Error Layout**: Returns accurate `400 Bad Request`, `404 Not Found`, `409 Conflict`, and `500 System Error` responses inside secure try/catch structures.

### Frontend Presentation Layer
- Interactive User Creation Form & Real-time Profile Index.
- Relational Task Assignment Form with dynamic User Selection Dropdowns.
- Operational Task Matrix showing complete assigned profile parameters, priority indicators, and status tracking badges.
- Built-in UI alerts highlighting error states, successful requests, and background database communication states.

---

## Tech Stack
- **Framework**: Next.js 15+ (App Router, Client Elements)
- **Database ORM**: Prisma 7.8.0 (Custom Output Architecture)
- **Database Engine**: PostgreSQL
- **SQL Driver Adapter**: `@prisma/adapter-pg` & `pg`
- **Styling**: Tailwind CSS

---

## Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- Node.js (v18.x or higher)
- PostgreSQL local server instance

### 1. Installation
Clone the repository, navigate into your root folder, and fetch the package files:
```bash
npm install