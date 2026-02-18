"use client";

import { useMemo, useState } from "react";

export function useSearch<T>(
  data: T[],
  selector: (item: T) => string
) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return data;

    const q = query.toLowerCase();

    return data.filter((item) =>
      selector(item).toLowerCase().includes(q)
    );
  }, [data, query, selector]);

  return {
    query,
    setQuery,
    results: filtered,
  };
}
