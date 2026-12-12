---
description: Data fetching conventions for this app. Data is fetched only in Server Components via helper functions in /data that wrap Drizzle ORM queries.
applyTo: "**/*.ts,**/*.tsx"
---

# Data Fetching Guidelines

## Core rules

- **Fetch data ONLY in Server Components.** No other mechanism is allowed: no Route Handlers (`app/api/**`) used for reading data, no Client Components fetching (`useEffect`, SWR, React Query, `fetch` from the browser), and no Server Actions used for reads.
- **All queries live in helper functions in the `/data` directory** (project root, e.g. `data/links.ts`). Server Components call these helpers and nothing else to get data.
- **Helpers wrap Drizzle ORM queries.** They import `db` from `@/db` and tables from `@/db/schema`.
- **Never use Drizzle or raw SQL directly in a Server Component** (or anywhere outside `/data`). Server Components must not import `@/db`, `@/db/schema`, `drizzle-orm`, or `sql`/`eq`/etc. operators.
- **Never use Drizzle or raw SQL in Client Components**, layouts, `proxy.ts`, or `lib/`. Client Components receive data as props from a Server Component.

## Helper functions (`/data`)

- One file per domain/entity (e.g. `data/links.ts`, `data/users.ts`). Export small, named, async functions (e.g. `getLinksByUserId`, `getLinkBySlug`).
- Add `import "server-only";` at the top of every file in `/data` so it can't be bundled into client code.
- Give functions explicit, typed parameters and return types (infer from the schema, e.g. `typeof linksTable.$inferSelect`). Don't return raw query builders.
- Use Drizzle's query builder (`db.select()...`, `db.query...`). Don't write raw SQL strings; if `sql` is truly unavoidable, keep it inside the `/data` helper and ask the user first.
- Keep helpers free of UI concerns. Mutations (insert/update/delete) also belong in `/data` helpers, called from Server Actions; Drizzle is never used directly in the action.

## Auth and data ownership

- Every helper that reads user-owned data MUST take the Clerk `userId` as an argument and filter by it. The Server Component gets `userId` from `await auth()` (see `auth.instructions.md`) and passes it in. Helpers never trust client input for the user ID and must not call `auth()` inside `'use cache'` scopes.
- Protect the page/component with `auth.protect()` before calling helpers.

## Server Component usage

- Call helpers directly from `async` Server Components and pass results to child components as props.
- With `cacheComponents: true`, wrap async Server Components that read request-time or user-specific data in `<Suspense>` close to the data-dependent UI, with a `loading.tsx` or fallback.
- Fetch independent data in parallel with `Promise.all` rather than sequential awaits.

## Example

```ts
// data/links.ts
import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { linksTable } from "@/db/schema";

export async function getLinksByUserId(userId: string) {
  return db.select().from(linksTable).where(eq(linksTable.userId, userId));
}
```

```tsx
// app/dashboard/links-list.tsx (Server Component)
import { auth } from "@clerk/nextjs/server";
import { getLinksByUserId } from "@/data/links";

export async function LinksList() {
  const { userId } = await auth.protect();
  const links = await getLinksByUserId(userId);
  return <ul>{links.map((l) => <li key={l.id}>{l.slug}</li>)}</ul>;
}
```
