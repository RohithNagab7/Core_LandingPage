'use client';

import PageHeader from '@/components/pageheaders/PageHeader';
import { EmployeesData } from '@/global/Peopledata';
import { useSearch } from '@/hooks/useSearch';
import PeopleCard from './sections/PeopleCard';
import Pagination from '@/components/pagination/Pagination';
import { usePagination } from '@/hooks/usePagination';

const PeoplePage = () => {
  const { query, setQuery, results } = useSearch(EmployeesData, (e) => e.name);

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
    <div className="relative flex flex-col p-2 md:p-4 rounded-2xl bg-white gap-4 min-h-0">
      <PageHeader isPeoplePage={true} value={query} onChange={setQuery} />

      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-2 md:gap-4 overflow-y-auto">
        {pageData.length > 0 ? (
          pageData.map((item) => <PeopleCard item={item} key={item.id} />)
        ) : (
          <div className="col-span-4 flex items-center justify-center h-full">
            <div className="text-center p-8 bg-gray-50 rounded-2xl w-full">
              {query.trim() ? (
                <>
                  <p className="text-lg font-semibold text-gray-700">
                    No results found
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    No employees matched
                  </p>
                </>
              ) : (
                <>
                  <p className="text-lg font-semibold text-gray-700">
                    No data available
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    There are no employees to display
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      <div className=" flex gap-4 justify-start items-center w-full">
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
    </div>
  );
};

export default PeoplePage;
