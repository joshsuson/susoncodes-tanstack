# Project Guidelines

## Commands

- Dev: `npm run dev`
- Build: `npm run build`
- Test: `npm run test` (vitest)
- Lint: `npm run lint`
- Format & Fix: `npm run check`

## Code Style

- No semicolons, single quotes, trailing commas (Prettier config)
- TypeScript strict mode enabled
- Path aliases: use `@/*` for `./src/*`
- React 19 with JSX transform
- No comments unless explicitly requested

## Imports

- External imports first, then internal
- Group by: React/framework, libraries, local modules
- Use path aliases `@/` for src imports

## Naming

- Components: PascalCase default exports
- Files: kebab-case for routes, PascalCase for components
- Types: PascalCase interfaces/types

## TanStack Router

- Routes in `src/routes/` using file-based routing
- Use `createFileRoute()` for route definitions
- Use `loader` for data fetching before render
- Access loader data with `Route.useLoaderData()`
- Root route in `src/routes/__root.tsx`

## TanStack Start

- Use `createServerFn()` for server functions
- Server functions defined inline with routes or in utils
- Use `.handler()` for implementation, `.inputValidator()` for validation
- Call `router.invalidate()` after mutations

## Sanity CMS

- Config: `sanity.config.ts` must include `basePath: '/admin'`
- Required plugins: `structureTool` and `visionTool` (from `@sanity/vision`)
- Schemas: `src/sanity/schemas/` using `defineType()` and `defineField()`
- Export from `src/sanity/schemas/index.ts`
- Import in `sanity.config.ts`
- Add document types to structure tool in `sanity.config.ts` using `S.listItem()` for singletons or `S.documentTypeList()` for collections
- Queries: `src/sanity/sanity.queries.ts` using `defineQuery()` with GROQ
- Client: `src/sanity/lib/client.ts`
- Fetch in server functions: `sanityClient.fetch(query)`
