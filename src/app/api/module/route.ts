import { type NextRequest } from "next/server";
import { listModules } from "@/lib/modules";
import type { Locale } from "@/lib/i18n";

export async function GET(request: NextRequest) {
  const locale = (request.nextUrl.searchParams.get("locale") ?? "en") as Locale;
  const modules = listModules(locale);
  return Response.json(modules);
}
