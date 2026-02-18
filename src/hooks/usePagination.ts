"use client";

import { useEffect, useMemo, useState } from "react";

export function usePagination<T>(data: T[], initialRows = 8) {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(initialRows);

  const total = data.length;
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));

  useEffect(() => {
    if (page > totalPages) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const paginated = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return data.slice(start, start + rowsPerPage);
  }, [data, page, rowsPerPage]);

  const startIndex = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const endIndex = Math.min(page * rowsPerPage, total);

  return {
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    total,
    totalPages,
    startIndex,
    endIndex,
    data: paginated,
  };
}
