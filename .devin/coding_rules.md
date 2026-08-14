# Local Full-Stack Coding Rules & Architecture (NestJS Stack)

## 1. Core Technical Stack & Framework
- **Framework & Language:** NestJS with TypeScript (Strict mode enabled, no implicit `any`, no `ts-ignore`).
- **Databases (100% Docker-Containerized):** 
  - Databases (PostgreSQL on `localhost:5432`, Redis on `localhost:6379`, MongoDB on `localhost:27017`) run strictly inside Docker containers via `docker-compose.yml`.
  - DO NOT require database software installed natively on host machine.
  - Initial database tables and seed data MUST be created automatically on Docker boot via `./docker/postgres-init.sql` (NO manual seeder files/commands required).
- **HTTP Client:** Axios (`@nestjs/axios`).
- **Testing:** Jest + Supertest (`@nestjs/testing` utilities for TDD).
- **Logging:** Custom NestJS Logger or Winston (`nest-winston`).
- **Containerization & Auto-Data Initialization (NO Manual Seeders):**
  - Do NOT require manual running of seeder scripts (e.g., no manual `npx sequelize db:seed` commands).
  - Database schema and initial seed data MUST be populated automatically on startup via Docker.
  - Use `docker-compose.yml` mounting an `init.sql` script into `/docker-entrypoint-initdb.d/` OR a custom `entrypoint.sh` script in the app Dockerfile that waits for DB readiness and populates initial data on container start.
  - Running `docker-compose up` MUST result in a fully populated, running database with zero extra manual steps.
- **Security: Never Trust User Input**
All input from `req.body`, `req.query`, or `req.params` must be validated before use.
Always use class-validators and validation pipes to validate incoming requests
- **Configuration Management (NO .env / dotenv):**
  - Configurations MUST be file-based JSON imports merged dynamically via `lodash.merge`.
  - Config structure:
    - `config/public-config.interface.ts`
    - `config/secret-config.interface.ts`
    - `config/development-config.json`
    - `config/staging-config.json`
    - `config/production-config.json`
    - `config/secrets/config.json` (Git Ignored)
  - Config Loader (`config/index.ts`):
    - Dynamically merges public environment settings with `secrets/config.json` based on `process.env.NODE_ENV`.
    - Export `appConfig` singleton and inject via a NestJS `ConfigService` or Provider.

---

## 2. NestJS Decorated Controller & Architecture Rules
- **NO Standalone Route Files:** Do NOT create separate `routes/` files or Express routers.
- **Decorated Controllers:** Route definitions and HTTP behavior MUST be defined directly on Controllers using NestJS decorators (`@Controller()`, `@Get()`, `@Post()`, `@Body()`, `@HttpCode()`, `@UseInterceptors()`).
- **N-Tier Layer Requirements:**
  - Every feature module MUST implement Controller, Service, and Repository layers.
  - Every layer MUST implement a corresponding Interface (`I<Resource>Controller`, `I<Resource>Service`, `I<Resource>Repository`).
- **Dependency Injection:** Use NestJS native constructor injection (`constructor(private readonly service: IService)`).
- **DTOs:** Request payloads MUST use class DTOs with `class-validator` and `class-transformer` decorators for automated input validation.

---

## 3. Strict No `enum` Policy
- **NO TypeScript `enum`s:** The use of TypeScript `enum` is STRICTLY FORBIDDEN.
- **Use String Literal Unions & `as const` Objects:**
  - `type OrderStatus = 'pending' | 'completed' | 'cancelled';`
  - `export const ORDER_STATUS = { PENDING: 'pending', COMPLETED: 'completed' } as const;`

---

## 4. No Magic Numbers & Centralized Constants
- **ZERO Magic Numbers / Hardcoded Strings:** Hardcoded numerical values, HTTP status codes, timeout durations, and status strings are BANNED.
- **Centralized Constants (`src/constants/`):**
  - Store frozen objects (`as const`) in dedicated files (`httpStatusCodes.ts`, `businessConstants.ts`, `errorMessages.ts`).

---

## 5. DRY Principle & Code Reuse Enforcement
- **Reuse Before Creating:** Check existing NestJS Modules, Services, and Interceptors before creating new ones.
- **Extend Base Classes:** Extend abstract/base repositories or base services rather than duplicating CRUD methods.

---

## 6. Error Handling & Structured Logging
- **NestJS Exception Filters:**
  - Use custom NestJS `HttpException` subclasses (`NotFoundException`, `BadRequestException`, `UnauthorizedException`).
  - Route all unhandled domain errors through a global NestJS `ExceptionFilter` returning standard JSON:
    `{ "success": false, "error": { "message": "...", "code": "...", "details": null } }`
- **Structured Logging:**
  - Plain `console.log` is FORBIDDEN. Use NestJS `Logger` or custom Winston instance (`this.logger.log()`, `this.logger.error()`).

---

## 7. Test-Driven Development (TDD) Requirement
- Write failing NestJS unit/integration tests using `@nestjs/testing` `Test.createTestingModule()` BEFORE implementation.
- Execute `npm test` via terminal before declaring tasks complete and resolve regressions immediately.

---

## 8. Communication & Live Summary Protocol
Provide a concise 3-point summary at the top of every response:
1. **Architectural Changes:** Created/updated NestJS Modules, Controllers, Services, Repositories, and DTOs.
2. **Reuse, Constants & Type Audit:** Reused utilities/base classes, constants defined, and zero `enum` verification.
3. **TDD Test Status:** Confirmation that NestJS test suite executed and passed.

---

## 9. Guide
1. Dont keep adding .md files only readme and very important files is enough not everything
