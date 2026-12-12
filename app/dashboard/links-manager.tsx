"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { Link } from "@/db/schema";
import { createLink, deleteLink, updateLink } from "./actions";

type LinkSummary = Pick<Link, "id" | "shortCode" | "originalUrl">;

function CreateLinkForm() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    startTransition(async () => {
      const result = await createLink({
        originalUrl,
        shortCode: shortCode || undefined,
      });

      if (!result.success) {
        setError(result.error);
        return;
      }

      setOriginalUrl("");
      setShortCode("");
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a link</CardTitle>
        <CardDescription>
          Add a destination URL and optionally choose a memorable short code.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <FieldGroup className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(12rem,1fr)]">
            <Field>
              <FieldLabel
                htmlFor="create-original-url"
              >
                Destination URL
              </FieldLabel>
              <Input
                id="create-original-url"
                className="h-10"
                type="url"
                placeholder="https://example.com/page"
                value={originalUrl}
                onChange={(event) => setOriginalUrl(event.target.value)}
                required
                disabled={isPending}
              />
            </Field>
            <Field>
              <FieldLabel
                htmlFor="create-short-code"
              >
                Short code <span className="text-muted-foreground">(optional)</span>
              </FieldLabel>
              <Input
                id="create-short-code"
                className="h-10"
                type="text"
                autoComplete="off"
                placeholder="e.g. summer-sale"
                value={shortCode}
                onChange={(event) => setShortCode(event.target.value)}
                disabled={isPending}
              />
            </Field>
          </FieldGroup>
          {error ? <FieldError>{error}</FieldError> : null}
          <div>
            <Button type="submit" disabled={isPending}>
              <Plus aria-hidden="true" data-icon="inline-start" />
              {isPending ? "Creating…" : "Create link"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function LinkItem({ link }: { link: LinkSummary }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [originalUrl, setOriginalUrl] = useState(link.originalUrl);
  const [shortCode, setShortCode] = useState(link.shortCode);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    startTransition(async () => {
      const result = await updateLink({
        id: link.id,
        originalUrl,
        shortCode,
      });

      if (!result.success) {
        setError(result.error);
        return;
      }

      setIsEditing(false);
    });
  }

  function handleDelete() {
    setError("");
    startTransition(async () => {
      const result = await deleteLink({ id: link.id });
      if (!result.success) {
        setError(result.error);
        return;
      }

      setIsDeleteDialogOpen(false);
    });
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-5 sm:p-6">
        {isEditing ? (
          <form className="flex flex-col gap-4" onSubmit={handleUpdate}>
            <FieldGroup className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(12rem,1fr)]">
              <Field>
                <FieldLabel
                  htmlFor={`url-${link.id}`}
                >
                  Destination URL
                </FieldLabel>
                <Input
                  id={`url-${link.id}`}
                  className="h-10"
                  type="url"
                  value={originalUrl}
                  onChange={(event) => setOriginalUrl(event.target.value)}
                  required
                  disabled={isPending}
                />
              </Field>
              <Field>
                <FieldLabel
                  htmlFor={`code-${link.id}`}
                >
                  Short code
                </FieldLabel>
                <Input
                  id={`code-${link.id}`}
                  className="h-10"
                  type="text"
                  value={shortCode}
                  onChange={(event) => setShortCode(event.target.value)}
                  required
                  disabled={isPending}
                />
              </Field>
            </FieldGroup>
            {error ? <FieldError>{error}</FieldError> : null}
            <div className="flex flex-wrap gap-2">
              <Button type="submit" size="sm" disabled={isPending}>
                {isPending ? "Saving…" : "Save changes"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setOriginalUrl(link.originalUrl);
                  setShortCode(link.shortCode);
                  setError("");
                  setIsEditing(false);
                }}
                disabled={isPending}
              >
                <X aria-hidden="true" data-icon="inline-start" />
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-foreground">/{link.shortCode}</p>
                <Badge variant="secondary">Short link</Badge>
              </div>
              <a
                href={link.originalUrl}
                target="_blank"
                rel="noreferrer"
                className="break-all text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {link.originalUrl}
              </a>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setError("");
                  setIsEditing(true);
                }}
                disabled={isPending}
              >
                <Pencil aria-hidden="true" data-icon="inline-start" />
                Edit
              </Button>
              <Button
                type="button"
                size="sm"
                variant="destructive"
                onClick={() => {
                  setError("");
                  setIsDeleteDialogOpen(true);
                }}
                disabled={isPending}
              >
                <Trash2 aria-hidden="true" data-icon="inline-start" />
                Delete
              </Button>
              <AlertDialog
                open={isDeleteDialogOpen}
                onOpenChange={(open) => {
                  if (isPending) {
                    return;
                  }
                  setIsDeleteDialogOpen(open);
                  if (!open) {
                    setError("");
                  }
                }}
              >
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete /{link.shortCode}?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently remove this link from your account.
                    </AlertDialogDescription>
                    {error ? <FieldError>{error}</FieldError> : null}
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel disabled={isPending}>
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={handleDelete}
                      disabled={isPending}
                    >
                      {isPending ? "Deleting…" : "Delete link"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        )}
        {!isEditing && !isDeleteDialogOpen && error ? (
          <FieldError>{error}</FieldError>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function LinksManager({ links }: { links: LinkSummary[] }) {
  return (
    <div className="flex flex-col gap-8">
      <CreateLinkForm />
      <section aria-labelledby="links-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="links-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Your links
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {links.length} {links.length === 1 ? "link" : "links"} in your
              account
            </p>
          </div>
        </div>
        {links.length ? (
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <LinkItem key={link.id} link={link} />
            ))}
          </div>
        ) : (
          <Empty className="border">
            <EmptyHeader>
              <EmptyTitle>No links yet</EmptyTitle>
              <EmptyDescription>
                Create your first short link above and it will appear here.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </div>
  );
}
