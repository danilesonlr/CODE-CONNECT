# AI Agent Instructions

## Project overview
- Root repository is a monorepo with two main workspaces:
  - `apps/api` — NestJS backend written in TypeScript
  - `apps/web` — React + Vite frontend written in JavaScript/JSX
- Use `pnpm` in this repository because root scripts and workspace conventions rely on it.

## Recommended commands
- Root-level monorepo:
  - `pnpm dev` — run both `web` and `api` in parallel
  - `pnpm build` — build both workspaces
  - `pnpm lint` — lint both workspaces
  - `pnpm test` — run tests for both workspaces
- App-specific:
  - `pnpm --filter api dev`
  - `pnpm --filter api build`
  - `pnpm --filter api lint`
  - `pnpm --filter api test`
  - `pnpm --filter web dev`
  - `pnpm --filter web build`
  - `pnpm --filter web lint`
  - `pnpm --filter web test`

## Codebase structure
- `apps/api/src` — NestJS controllers, modules, services, and bootstrap code
- `apps/web/src` — React application entrypoint, components, styles, and assets
- `apps/web/index.html` — frontend HTML shell
- `apps/api/nest-cli.json` and `tsconfig.*.json` — NestJS project configuration

## Agent behavior
- Prefer root `pnpm` scripts for cross-workspace tasks.
- Keep frontend and backend changes isolated unless a feature explicitly spans both apps.
- Do not modify generated or starter boilerplate unless necessary for a real feature.
- Use app-level README docs for details rather than duplicating them:
  - `apps/api/README.md`
  - `apps/web/README.md`

## Useful notes
- `apps/web` is a Vite React app using JSX, not TypeScript.
- `apps/api` is a NestJS TypeScript app; follow Nest module/controller/service patterns.
- There is a `package-lock.json` at root, but the active workspace package management is `pnpm`.

## Frontend conventions
- Use atomic design for UI structure: `atoms`, `molecules`, `organisms`, `pages`, etc.
- Prefer Tailwind CSS for styling and utility-driven layout.
- Every component should include at least one test covering its essential rendering or interaction.
- Keep component tests focused on user-facing behavior rather than implementation details.

## Backend conventions
- Follow the **NestJS module/controller/service pattern** for `apps/api`:
  - **Modules**: Create feature-based modules (e.g., `users.module.ts`, `products.module.ts`)
  - **Controllers**: Handle HTTP requests and delegate to services
  - **Services**: Contain all business logic and data operations
  - Example structure: `feature/feature.module.ts`, `feature/feature.controller.ts`, `feature/feature.service.ts`
- Follow RESTful API principles:
  - Design resources with clear nouns and use standard HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).
  - Return appropriate status codes and consistent JSON response shapes.
  - Keep controllers thin and place business logic in services.
- Prefer predictable, resource-oriented routes and avoid RPC-style endpoint names.

## Git conventions
- Use Conventional Commits for both frontend and backend work.
- Prefer commit messages like `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, etc.

## Implementation and Testing Requirements

### Backend Implementation (`apps/api`)
When implementing features in the NestJS backend:

1. **Module Structure**
   - Create a new module for each feature domain
   - Modules should follow NestJS patterns: `feature.module.ts`, `feature.controller.ts`, `feature.service.ts`
   - Place shared utilities in `common` or `shared` directories

2. **Unit Testing Requirements**
   - **Every service** must have unit tests covering:
     - Core business logic and happy path scenarios
     - Error handling and edge cases
     - Dependencies mocking with `@nestjs/testing`
   - **Every controller** must have tests covering:
     - HTTP endpoint routing and responses
     - Input validation
     - Authorization and permissions (if applicable)
   - Test file naming: `feature.service.spec.ts` or `feature.controller.spec.ts`
   - Minimum coverage target: **80% of service methods**
   - Run tests: `pnpm --filter api test`

3. **Example Backend Test Structure**
   ```typescript
   describe('UserService', () => {
     let service: UserService;
     
     beforeEach(async () => {
       const module = await Test.createTestingModule({
         providers: [UserService],
       }).compile();
       service = module.get<UserService>(UserService);
     });
     
     it('should create a user', async () => {
       // Test implementation
     });
   });
   ```

### Frontend Implementation (`apps/web`)
When implementing features in the React frontend:

1. **Component Structure**
   - Follow atomic design principles: place components in `atoms`, `molecules`, `organisms`, or `pages`
   - Each component should be self-contained and reusable
   - Use JSX for component templates
   - Keep component logic focused and single-responsibility

2. **Unit Testing Requirements**
   - **Every component** must have tests covering:
     - Rendering with default props
     - User interactions (clicks, form submissions, etc.)
     - Conditional rendering based on props or state
     - Edge cases and error states
   - **Every hook** must have tests covering:
     - State updates and side effects
     - Dependencies array behavior
     - Error handling
   - Test file naming: `Component.test.jsx` or `component.test.jsx`
   - Testing library preference: React Testing Library (user-centric testing)
   - Minimum coverage target: **80% of component code**
   - Run tests: `pnpm --filter web test`

3. **Example Frontend Test Structure**
   ```jsx
   import { render, screen, fireEvent } from '@testing-library/react';
   import { Button } from './Button';
   
   describe('Button Component', () => {
     it('should render button with text', () => {
       render(<Button>Click me</Button>);
       expect(screen.getByText('Click me')).toBeInTheDocument();
     });
     
     it('should call onClick handler on click', () => {
       const handleClick = jest.fn();
       render(<Button onClick={handleClick}>Click me</Button>);
       fireEvent.click(screen.getByText('Click me'));
       expect(handleClick).toHaveBeenCalled();
     });
   });
   ```

### Full-Stack Feature Implementation Checklist

When implementing a feature that spans both backend and frontend:

- [ ] **Backend**
  - [ ] Create NestJS module with controller and service
  - [ ] Write unit tests for service methods (min. 80% coverage)
  - [ ] Write unit tests for controller endpoints
  - [ ] Run `pnpm --filter api test` and verify all tests pass
  - [ ] Run `pnpm --filter api lint` to ensure code quality

- [ ] **Frontend**
  - [ ] Create React components using atomic design
  - [ ] Write unit tests for each component (min. 80% coverage)
  - [ ] Write tests for custom hooks if applicable
  - [ ] Run `pnpm --filter web test` and verify all tests pass
  - [ ] Run `pnpm --filter web lint` to ensure code quality

- [ ] **Integration**
  - [ ] Test API integration between frontend and backend
  - [ ] Run full test suite: `pnpm test`
  - [ ] Run full build: `pnpm build`
  - [ ] Verify no console errors or warnings

## When working on tasks
- Validate changes with the appropriate workspace command first:
  - backend work: `pnpm --filter api test` or `pnpm --filter api lint`
  - frontend work: `pnpm --filter web test` or `pnpm --filter web lint`
- For full-project verification, use `pnpm build` and `pnpm test` at the root.
- Always write and run unit tests for new components before considering work complete
- Ensure minimum 80% code coverage for all new implementations
