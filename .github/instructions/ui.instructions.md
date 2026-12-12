---
description: UI conventions for this app. All UI must be built with shadcn/ui components.
applyTo: "app/**/*.tsx,components/**/*.tsx,app/globals.css"
---

# UI Guidelines (shadcn/ui)

All UI in this app MUST be built with shadcn/ui components. Do not create custom components unless absolutely necessary.

Before writing or changing any UI, load the `shadcn` skill (`.agents/skills/shadcn/SKILL.md`) and follow it. It is the source of truth for current shadcn usage; this file only summarizes project specifics.

## Project setup (see `components.json`)

- Style `base-nova`, base **Base UI** (`@base-ui/react`), not Radix.
- Tailwind CSS v4, global CSS in `app/globals.css` (edit it; never create another CSS file).
- Icons: `lucide-react` only.
- Next.js App Router with RSC. Add `"use client"` only to files that use state, effects, event handlers, or browser APIs.
- Aliases: components `@/components`, ui `@/components/ui`, utils `@/lib/utils` (`cn`), hooks `@/hooks`.
- Run the CLI with `npx shadcn@latest`.

## Workflow

1. Check `components/ui/` for installed components first. Don't re-add or import components that aren't installed.
2. If a component is missing, search with `npx shadcn@latest search @shadcn -q "<term>"`, then install it with `npx shadcn@latest add <component>`. Don't hand-write components that exist in the registry. Don't guess a registry other than `@shadcn`; ask the user if one is needed.
3. Before using a component, run `npx shadcn@latest docs <component>` and fetch the returned URLs to get the correct Base UI API.
4. After adding a component, read the generated file and check imports, composition, and icon library.
5. Never hand-edit files in `components/ui/` for one-off needs. Use variants/props and `className` for layout. Update upstream components with `--dry-run` / `--diff`; never use `--overwrite` without user approval.
6. Compose UI from existing components (for example Card + Field + Input + Button for a form, Table + Badge for a list). Only create a wrapper component in `components/` when composition is reused and no shadcn component covers it. It must itself be composed of shadcn components.

## Base UI rules

- Custom triggers use `render`, not `asChild`: `<DialogTrigger render={<Button />}>Open</DialogTrigger>`.
- When `render` yields a non-button element (such as `<a>` or `<Link>`), add `nativeButton={false}`: `<Button render={<Link href="/x" />} nativeButton={false}>Go</Button>`.
- Toasts use the shadcn `toast` component (Base UI), not `sonner`.
- See `.agents/skills/shadcn/rules/base-vs-radix.md` for Select, ToggleGroup, Slider, and Accordion differences.

## Styling

- Use semantic tokens (`bg-background`, `text-muted-foreground`, `bg-primary`). Never use raw colors like `bg-blue-500` or `bg-purple-700`.
- Prefer built-in variants and sizes (`variant="outline"`, `size="sm"`) over custom styles.
- `className` is for layout only. Don't override component colors or typography.
- No `space-x-*` / `space-y-*`. Use `flex` with `gap-*` (`flex flex-col gap-4`).
- Use `size-*` when width and height are equal.
- Use `truncate`, and `cn()` for conditional classes.
- No manual `dark:` color overrides. Semantic tokens handle dark mode.
- No manual `z-index` on Dialog, Sheet, Popover, or other overlays.

## Component usage

- Forms: `FieldGroup` + `Field` + `FieldLabel`. Use `InputGroup` with `InputGroupInput`/`InputGroupAddon` for inputs with buttons or icons. Use `FieldSet` + `FieldLegend` for grouped checkboxes or radios. Mark validation with `data-invalid` on `Field` and `aria-invalid` on the control.
- Cards use the full composition: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- Options sets of 2–7 choices use `ToggleGroup`.
- `Dialog`, `Sheet`, `Drawer`, and `AlertDialog` always include a title (`sr-only` if hidden). Use `AlertDialog` for destructive confirmations.
- Items go inside their group (`SelectItem` in `SelectGroup`, `DropdownMenuItem` in `DropdownMenuGroup`).
- `TabsTrigger` goes inside `TabsList`. `Avatar` always has `AvatarFallback`.
- Replace custom markup with components: `Alert` for callouts, `Empty` for empty states, `Separator` for dividers, `Skeleton` for loading, `Badge` for pills/tags, `Spinner` for pending state, `Table` for tabular data.
- `Button` has no loading prop. Compose `Spinner` with `data-icon="inline-start"` and `disabled`.

## Icons

- Import from `lucide-react` and pass icons as components.
- Inside `Button`, use `data-icon="inline-start"` or `"inline-end"` and no sizing classes (no `size-4`, `w-4 h-4`).

## Clerk UI

- Clerk's own components (`SignInButton`, `SignUpButton`, `UserButton`, and so on) are used as-is. Wrap triggers in shadcn `Button` instead of raw `<button>` elements with custom classes. Follow the `clerk-nextjs-patterns` skill for auth behavior.
