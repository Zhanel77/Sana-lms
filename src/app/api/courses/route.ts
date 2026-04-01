import type { NextRequest } from "next/server";

import { coursesRepository } from "@/infrastructure/mock/repositories/courses-repository";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const response = coursesRepository.list({
    category: searchParams.get("category") ?? undefined,
    format: searchParams.get("format") ?? undefined,
    search: searchParams.get("search") ?? undefined,
    status: searchParams.get("status") ?? undefined,
  });

  return Response.json(response);
}
