"use server";

import { auth } from "@clerk/nextjs/server";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import {
  createLinkForUser,
  deleteLinkForUser,
  getLinkByIdForUser,
  isShortCodeInUse,
  updateLinkForUser,
} from "@/data/links";
import {
  createLinkSchema,
  deleteLinkSchema,
  updateLinkSchema,
  type CreateLinkInput,
  type DeleteLinkInput,
  type LinkActionResult,
  type UpdateLinkInput,
} from "./schemas";

function validationError(error: { issues: { message: string }[] }): string {
  return error.issues[0]?.message ?? "Check the link details and try again.";
}

export async function createLink(
  input: CreateLinkInput,
): Promise<LinkActionResult> {
  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: validationError(parsed.error) };
  }

  const { userId } = await auth.protect();
  let shortCode = parsed.data.shortCode;

  if (shortCode) {
    if (await isShortCodeInUse(shortCode)) {
      return { success: false, error: "That short code is already in use." };
    }
  } else {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      shortCode = randomBytes(6).toString("base64url");
      if (!(await isShortCodeInUse(shortCode))) {
        break;
      }
      shortCode = undefined;
    }
  }

  if (!shortCode) {
    return {
      success: false,
      error: "A unique short code could not be generated. Try again.",
    };
  }

  await createLinkForUser({
    userId,
    originalUrl: parsed.data.originalUrl,
    shortCode,
  });

  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateLink(
  input: UpdateLinkInput,
): Promise<LinkActionResult> {
  const parsed = updateLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: validationError(parsed.error) };
  }

  const { userId } = await auth.protect();
  const existingLink = await getLinkByIdForUser(parsed.data.id, userId);
  if (!existingLink) {
    return {
      success: false,
      error: "That link could not be found in your account.",
    };
  }

  if (
    existingLink.shortCode !== parsed.data.shortCode &&
    (await isShortCodeInUse(parsed.data.shortCode, parsed.data.id))
  ) {
    return { success: false, error: "That short code is already in use." };
  }

  const link = await updateLinkForUser(parsed.data.id, userId, {
    originalUrl: parsed.data.originalUrl,
    shortCode: parsed.data.shortCode,
  });

  if (!link) {
    return {
      success: false,
      error: "That link could not be found in your account.",
    };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteLink(
  input: DeleteLinkInput,
): Promise<LinkActionResult> {
  const parsed = deleteLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: validationError(parsed.error) };
  }

  const { userId } = await auth.protect();
  const deleted = await deleteLinkForUser(parsed.data.id, userId);

  if (!deleted) {
    return {
      success: false,
      error: "That link could not be found in your account.",
    };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
