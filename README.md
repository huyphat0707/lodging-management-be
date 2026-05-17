# NestJS Project
 feature-based module.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Config database:**
   - Modify the `.env` file with your PostgreSQL connection information.
   - etc:
     ```
     DB_HOST=localhost
     DB_PORT=5432
     DB_USERNAME=postgres
     DB_PASSWORD=password
     DB_NAME=nestjs_db
     ```

3. **Run application:**
   ```bash
   # Development
   npm run start:dev

   # Production
   npm run build
   npm run start:prod
   ```
## Commands

```bash
# Development
npm run start:dev

# Build
npm run build

# Production
npm run start:prod

# Lint
npm run lint

# Format
npm run format

# Testing
npm test
npm run test:watch
npm run test:cov
```

## Tech Stack

- **Framework:** NestJS
- **Database:** PostgreSQL
- **ORM:** TypeORM
- **Language:** TypeScript
