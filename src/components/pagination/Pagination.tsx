import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  page: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  total: number;
  rowsPerPage: number;
  setPage: (p: number) => void;
  setRowsPerPage: (n: number) => void;
}

const Pagination = ({
  page,
  totalPages,
  startIndex,
  endIndex,
  total,
  rowsPerPage,
  setPage,
  setRowsPerPage,
}: Props) => {
  return (
    <div className="flex flex-row items-center justify-start py-1 text-sm text-[#3D3936] bg-white w-full gap-3.5">
      
      <div className="flex items-center gap-1 md:gap-2">
        <span className="text-xs md:text-md text-black font-semibold ">Rows per page:</span>
        <select
          value={rowsPerPage}
          onChange={(e) => setRowsPerPage(Number(e.target.value))}
          className="border border-[#E5E5E4] rounded-lg p-1 md:px-2 md:py-1"
        >
          {[10, 20, 30].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>

    
      <p className="text-[10px] md:text-sm">
        {startIndex}–{endIndex} of {total}
      </p>

      
      <div className="flex items-center gap-1 md:gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="p-0.5 md:p-1 disabled:opacity-40"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="p-0.5 md:p-1 disabled:opacity-40"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
