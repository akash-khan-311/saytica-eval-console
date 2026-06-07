import { Model } from "@/types/model";


export type SortKey = "accuracy" | "latencyMs" | "costPer1k";

export function filterModels(
  models: Model[],
  search: string,
  provider: string
) {
  let data = [...models];

  if (search) {
    data = data.filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (provider !== "all") {
    data = data.filter((m) => m.provider === provider);
  }

  return data;
}

export function sortModels(models: Model[], sort: SortKey) {
  return [...models].sort((a, b) => {
    const aVal = a[sort] ?? -1;
    const bVal = b[sort] ?? -1;

    if (sort === "latencyMs") return aVal - bVal;
    return bVal - aVal;
  });
}