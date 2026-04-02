import { type NextRequest } from "next/server";
import { loadModule } from "@/lib/modules";
import type { Locale } from "@/lib/i18n";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const locale = (request.nextUrl.searchParams.get("locale") ?? "en") as Locale;
  const mod = loadModule(slug, locale);

  if (!mod) {
    return Response.json({ error: "Module not found" }, { status: 404 });
  }

  return Response.json(mod);
}
