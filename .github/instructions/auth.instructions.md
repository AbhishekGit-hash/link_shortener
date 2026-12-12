---
description: Authentication conventions for this app. All auth is handled exclusively via Clerk.
applyTo: "**/*.ts,**/*.tsx"
---

# Auth Guidelines (Clerk)

All authentication and authorization in this app is handled by **Clerk** (`@clerk/nextjs`). Never implement auth any other way: no NextAuth/Auth.js, Better Auth, Lucia, custom sessions, hand-rolled JWTs, password or cookie handling, or auth tables in `db/schema.ts`. If a requirement seems to need something Clerk doesn't provide, ask the user instead of adding another mechanism.

## Required skill

Before writing or changing ANY Clerk-related code (sign-in/up UI, `auth()`, `currentUser()`, `proxy.ts`, route/page protection, Server Actions, API routes, caching, webhooks), load the `clerk-nextjs-patterns` skill (`.agents/skills/clerk-nextjs-patterns/SKILL.md`) and follow it, including the matching file in its `references/` folder:

| Task | Reference |
| --- | --- |
| Server vs client auth | `references/server-vs-client.md` |
| Protecting pages, handlers, Server Actions | `references/middleware-strategies.md` |
| Server Actions | `references/server-actions.md` |
| API routes (401 vs 403) | `references/api-routes.md` |
| User-scoped caching | `references/caching-auth.md` |

The skill is the source of truth; this file only summarizes project specifics.

## Project setup

- `@clerk/nextjs` v7 (Core 3). Use `isAuthenticated`, `sessionStatus`, and `<Show>`; do not use the Core 2 APIs (`<SignedIn>`, `<SignedOut>`, `<Protect>`, `auth().protect()`).
- Next.js 16 with `cacheComponents: true`. The middleware file is `proxy.ts` (not `middleware.ts`).
- `<ClerkProvider>` is in `app/layout.tsx`. Don't add a second provider.
- Clerk keys come from environment variables (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`). Never hardcode or commit them.

## Rules

- **`proxy.ts`**: keep `clerkMiddleware()` bare, with the existing `config.matcher` (including `'/(api|trpc)(.*)'`). Don't add `createRouteMatcher` (deprecated) or route protection there.
- **Protect each resource where it runs.** Call `await auth.protect()` at the top of every protected page, Route Handler, and Server Action. A layout check is only an addition, never a substitute.
- **Server code** uses `await auth()` / `currentUser()` from `@clerk/nextjs/server`. Always `await`. **Client code** uses hooks (`useAuth`, `useUser`, `useSession`) from `@clerk/nextjs`. Never mix them.
- **Authorization**: prefer features/permissions over roles (`auth.protect({ permission })`, `<Show when={{ permission }}>`).
- **Server Actions are public endpoints**: always verify auth before doing anything. Take the user ID from `auth()`, never from client input.
- **API routes**: return `401` when not signed in and `403` when signed in without permission.
- **Data ownership**: every query/mutation on user data must be scoped by the Clerk `userId` from the server. Store the Clerk user ID as a plain text column; don't mirror Clerk's user table.
- **Never trust client-side checks** (`<Show>`, hooks) for security. They only control rendering.

## Cache Components

- Wrap `<Show>` (in Server Components) and any Server Component calling `auth()` or `currentUser()` in `<Suspense>`, as close to the auth-dependent UI as possible. Keep `<ClerkProvider>` and static layout outside it.
- A page gated by `auth.protect()` keeps the check at the top and gets a `loading.tsx` next to it.
- Pages that read data via `auth()`/`currentUser()` stay synchronous and move the read into an async child inside `<Suspense>`.
- Wrap catch-all `<SignIn />`, `<SignUp />`, `<UserProfile />` pages in `<Suspense>`.
- Never call `auth()` inside `'use cache'`. Read `userId` outside and pass it in as an argument so it is part of the cache key.

## UI

- Use Clerk's prebuilt components (`SignInButton`, `SignUpButton`, `UserButton`, `<SignIn />`, `<SignUp />`) rather than building custom auth forms. Wrap triggers in shadcn `Button` per `ui.instructions.md`; don't use raw `<button>` elements with custom classes.
