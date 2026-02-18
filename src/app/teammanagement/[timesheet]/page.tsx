'use client';

import PageHeader from '@/components/pageheaders/PageHeader';
import {
  timesheetColumns,
  TimeSheetSummary,
  timesheetTableData,
} from '@/global/TimeSheetData';
import { useSearch } from '@/hooks/useSearch';
import SummaryCard from '../sections/SummaryCard';
import Pagination from '@/components/pagination/Pagination';
import CustomTable from '../sections/CustomTable';
import { usePagination } from '@/hooks/usePagination';

const TeamSheetPage = () => {
  const { query, setQuery, results } = useSearch(
    timesheetTableData,
    (row) => row.name,
  );
  const {
    data: pageData,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    total,
    totalPages,
    startIndex,
    endIndex,
  } = usePagination(results, 10);
  return (
    <div className="relative flex flex-col p-2 md:p-4 rounded-2xl bg-white gap-4 min-h-0 w-full">
      <PageHeader isPeoplePage={false} value={query} onChange={setQuery} />
      <div className="flex h-min min-h-26 md:min-h-auto md:h-auto gap-2 items-start justify-start w-full overflow-x-auto overflow-y-hidden md:overflow-visible">
        {TimeSheetSummary.map((item, index) => {
          return <SummaryCard item={item} key={index} />;
        })}
      </div>
   
        <CustomTable columns={timesheetColumns} data={pageData} />
     

      <Pagination
        page={page}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        total={total}
        rowsPerPage={rowsPerPage}
        setPage={setPage}
        setRowsPerPage={setRowsPerPage}
      />
    </div>
  );
};

export default TeamSheetPage;
