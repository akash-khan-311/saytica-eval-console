import { NextResponse } from "next/server";
import models from "@/data/models.json";

export async function GET() {
  const normalizedModels = models.map((model) => ({
    ...model,
    name: model.name.trim(),
    provider: model.provider.trim(),
  }));

  return NextResponse.json(normalizedModels);
}
