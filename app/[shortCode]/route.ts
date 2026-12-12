import { getOriginalUrlByShortCode } from "@/data/links";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ shortCode: string }> },
) {
  const { shortCode } = await params;
  const originalUrl = await getOriginalUrlByShortCode(shortCode);

  if (!originalUrl) {
    return Response.json({ error: "Link not found" }, { status: 404 });
  }

  return Response.redirect(originalUrl, 307);
}
