"use client";

import { Button } from "@/components/ui/button";

type Props = {
  role: "annotator" | "client";
  setRole: (role: "annotator" | "client") => void;
};

export default function RoleToggle({ role, setRole }: Props) {
  return (
    <div className="flex gap-2">
      <Button
        variant={role === "annotator" ? "default" : "outline"}
        onClick={() => setRole("annotator")}
      >
        Annotator
      </Button>

      <Button
        variant={role === "client" ? "default" : "outline"}
        onClick={() => setRole("client")}
      >
        Client
      </Button>
    </div>
  );
}
