/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Filters({
  search,
  setSearch,
 
  setSort,
 
  setProvider,
  providers,
}: any) {
  return (
    <div className="flex gap-2 flex-wrap">
      <Input
        placeholder="Search models..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Select onValueChange={setSort}>
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Sort" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="accuracy">Accuracy</SelectItem>
          <SelectItem value="latencyMs">Latency</SelectItem>
          <SelectItem value="costPer1k">Cost</SelectItem>
        </SelectContent>
      </Select>

      <Select onValueChange={setProvider}>
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Provider" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          {providers.map((p: string) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
