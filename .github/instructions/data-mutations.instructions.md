---
description: Data mutation conventions for this app. Mutations are done only via Server Actions with strictly typed, zod-validated arguments that call helper functions in /data wrapping Drizzle ORM queries.
applyTo: "**/*.ts,**/*.tsx"
---

# Data Mutation Guidelines

## Core rules

- **Mutate data ONLY via Server Actions** (`"use server"`). No Route Handlers (`app/api/**`), no Client Components writing to the database, and no Server Components performing writes.
- **Server Actions are called from Client Components** (e.g. from an event handler, `useTransition`, or a form's `onSubmit`/`action` wrapper). Server Components only read data (see `data-fetching.instructions.md`).
- **Server Actions MUST NOT use Drizzle or raw SQL directly.** They must not import `@/db`, `@/db/schema`, `drizzle-orm`, or `sql`/`eq`/etc. operators. All database access goes through helper functions in `/data`.
- **Helpers in `/data` wrap Drizzle ORM queries** (insert/update/delete). They import `db` from `@/db` and tables from `@/db/schema`, and start with `import "server-only";`.
- **Never use raw SQL strings.** If `sql` is truly unavoidable, keep it inside the `/data` helper and ask the user first.

## Server Action arguments

- **Arguments MUST have strict, explicit types.** Do NOT use `FormData` as a parameter type (and don't accept `unknown`/`any`/`object` as the public contract). Pass a typed object, e.g. `createLink(input: CreateLinkInput)`.
- **Infer the type from the zod schema** so the type and validation never drift: `type CreateLinkInput = z.infer<typeof createLinkSchema>`.
- **Validate ALL data passed to a Server Action with zod**, at the top of the action, before any other logic. Use `safeParse` and return a typed error result on failure; never trust the TypeScript type alone, since Server Actions are public endpoints.
- Define schemas next to the action (e.g. `app/dashboard/actions.ts` or `app/dashboard/schemas.ts`). If a schema is shared with a Client Component form, put it in a file without `"use server"` (Next.js only allows async function exports from `"use server"` files).
- Client Components that use a form should read field values into a typed object (e.g. via React Hook Form + `zodResolver`, or controlled state) and call the action with that object, not with `FormData`.

## Auth and data ownership

- Every action MUST authenticate via Clerk (`await auth()` / `auth.protect()`; see `auth.instructions.md`) and obtain `userId` on the server. **Never accept `userId` as an action argument** or trust any client-supplied ownership.
- Pass the server-derived `userId` to the `/data` helper, which MUST scope updates/deletes by it (e.g. `where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))`) so users can only mutate their own rows.

## Server Action structure

1. `"use server"` at the top of the file.
2. Validate input with zod (`safeParse`).
3. Authenticate and get `userId`.
4. Call the `/data` helper(s) with the validated data and `userId`.
5. Revalidate affected data (`revalidatePath` / `revalidateTag` / `updateTag` as appropriate for this Next.js version; check `node_modules/next/dist/docs/`).
6. Return a typed, serializable result (e.g. `{ success: true, data } | { success: false, error }`). Don't throw for expected validation/ownership failures.

## Example

```ts
// data/links.ts
import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { linksTable } from "@/db/schema";

export async function insertLink(data: { userId: string; url: string; slug: string }) {
  const [link] = await db.insert(linksTable).values(data).returning();
  return link;
}

export async function deleteLink(id: number, userId: string) {
  await db
    .delete(linksTable)
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)));
}
```

```ts
// app/dashboard/actions.ts
"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { insertLink } from "@/data/links";

const createLinkSchema = z.object({
  url: z.url(),
  slug: z.string().min(3).max(32),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;

export async function createLink(input: CreateLinkInput) {
  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: z.flattenError(parsed.error) };
  }

  const { userId } = await auth.protect();
  const link = await insertLink({ userId, ...parsed.data });

  revalidatePath("/dashboard");
  return { success: true as const, data: link };
}
```

```tsx
// app/dashboard/create-link-form.tsx
"use client";

import { useTransition } from "react";
import { createLink, type CreateLinkInput } from "./actions";

export function CreateLinkForm() {
  const [isPending, startTransition] = useTransition();

  function onSubmit(values: CreateLinkInput) {
    startTransition(async () => {
      const result = await createLink(values);
      // handle result.success / result.error
    });
  }

  // ...render shadcn/ui form (see ui.instructions.md) and call onSubmit with typed values
}
```
