/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function LeaderboardTable({ data }: any) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Model</TableHead>
          <TableHead>Provider</TableHead>
          <TableHead>Accuracy</TableHead>
          <TableHead>Latency</TableHead>
          <TableHead>Cost</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((m: any) => (
          <TableRow key={m.id}>
            <TableCell className="font-medium">{m.name}</TableCell>
            <TableCell>{m.provider}</TableCell>
            <TableCell>{m.accuracy ?? "N/A"}</TableCell>
            <TableCell>{m.latencyMs}ms</TableCell>
            <TableCell>{m.costPer1k ?? "N/A"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
