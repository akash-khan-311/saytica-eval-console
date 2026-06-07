"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { useModels } from "@/hooks/useModel";
import { filterModels, SortKey, sortModels } from "@/utils/model.utils";

import LeaderboardTable from "@/components/LeaderBoard/LeaderBoardTable";
import Filters from "@/components/LeaderBoard/LeaderBoardFilter";

export default function Leaderboard() {
  const { models } = useModels();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("accuracy");
  const [provider, setProvider] = useState("all");

  const providers = useMemo(() => {
    return Array.from(new Set(models.map((m) => m.provider)));
  }, [models]);

  const processed = useMemo(() => {
    const filtered = filterModels(models, search, provider);
    return sortModels(filtered, sort);
  }, [models, search, sort, provider]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Model Leaderboard</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        provider={provider}
        setProvider={setProvider}
        providers={providers}
      />

      <Card className="p-4">
        <LeaderboardTable data={processed} />
      </Card>
    </div>
  );
}
