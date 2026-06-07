"use client";

import { Model } from "@/types/model";
import { useEffect, useState } from "react";



export function useModels() {
  const [models, setModels] = useState<Model[]>([]);

  useEffect(() => {
    fetch("/api/models")
      .then((res) => res.json())
      .then(setModels);
  }, []);

  return { models };
}