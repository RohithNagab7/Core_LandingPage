// 'use client';

// import Image, { StaticImageData } from 'next/image';
// import { LucideIcon } from 'lucide-react';
// import { TimesheetColumn, TimesheetTableRow } from '@/global/GlobalUtils';

// export type Column = {
//   key: string;
//   label: string;
//   icon?: LucideIcon;
// };

// type Props = {
//   columns: TimesheetColumn[];
//   data: TimesheetTableRow[];
// };

// const CustomTable = ({ columns, data }: Props) => {
//   return (
//     <div className="flex flex-col h-full min-h-0 overflow-hidden">
//       {/* SCROLL AREA */}
//       <div className="flex-1 overflow-y-auto">
//         <table className="w-full ">
//           {/* HEADER */}
//           <thead className=" bg-white rounded-2xl">
//             <tr className="border border-[#E5E5E4] sticky top-0 z-10 rounded-2xl">
//               {columns.map((col) => {
//                 const Icon = col.icon;

//                 return (
//                   <th
//                     key={String(col.key)}
//                     className="
                     
//                       px-6 py-3
//                       bg-white
//                       text-left text-sm font-medium text-[#3D3936]
//                     "
//                   >
//                     <div className="flex items-center gap-1">
//                       <span>{col.label}</span>
//                       {Icon && <Icon size={14} className="text-[#947550]" />}
//                     </div>
//                   </th>
//                 );
//               })}
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((row) => (
//               <tr key={row.id} className="border-b border-[#E5E5E4]">
//                 {columns.map((col) => {
//                   const value = row[col.key];

//                   if (col.key === 'employee') {
//                     return (
//                       <td key={String(col.key)} className="px-6 py-4">
//                         <div className="flex items-center gap-3">
//                           <Image
//                             src={row.avatar}
//                             alt={row.name}
//                             width={28}
//                             height={28}
//                             className="rounded-full"
//                           />
//                           <span className="font-medium text-[#3D3936]">
//                             {row.name}
//                           </span>
//                         </div>
//                       </td>
//                     );
//                   }

//                   return (
//                     <td
//                       key={String(col.key)}
//                       className="px-6 py-4 text-sm text-[#3D3936]"
//                     >
//                       {String(value)}
//                     </td>
//                   );
//                 })}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default CustomTable;


'use client';

import Image from 'next/image';
import { LucideIcon } from 'lucide-react';
import { TimesheetColumn, TimesheetTableRow } from '@/global/GlobalUtils';

export type Column = {
  key: string;
  label: string;
  icon?: LucideIcon;
};

type Props = {
  columns: TimesheetColumn[];
  data: TimesheetTableRow[];
};

const CustomTable = ({ columns, data }: Props) => {
  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden  ">

      <div className="flex-1 overflow-y-auto">
        <table className="w-full">
          
          <thead className="bg-white">
            <tr className="sticky top-0 z-10 border border-[#E5E5E4] rounded-2xl">
              {columns.map((col, index) => {
                const Icon = col.icon;
                const isFirst = index === 0;
                const isLast = index === columns.length - 1;

                return (
                  <th
                    key={String(col.key)}
                    className={`
                      px-6 py-3
                      bg-white
                      text-left text-sm font-medium text-[#3D3936]
                      ${isFirst ? 'rounded-tl-2xl rounded-bl-2xl' : ''}
                      ${isLast ? 'rounded-tr-2xl rounded-br-2xl' : ''}
                    `}
                  >
                    <div className="flex items-center gap-1">
                      <span>{col.label}</span>
                      {Icon && <Icon size={14} className="text-[#947550]" />}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {data.map((row) => (
              <tr key={row.id} className="border-b border-[#E5E5E4] last:border-b-0">
                {columns.map((col) => {
                  const value = row[col.key as keyof TimesheetTableRow];

                  if (col.key === 'employee') {
                    return (
                      <td key={String(col.key)} className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Image
                            src={row.avatar}
                            alt={row.name}
                            width={28}
                            height={28}
                            className="rounded-full"
                          />
                          <span className="font-medium text-[#3D3936]">
                            {row.name}
                          </span>
                        </div>
                      </td>
                    );
                  }

                  return (
                    <td
                      key={String(col.key)}
                      className="px-6 py-4 text-sm text-[#3D3936]"
                    >
                      {value !== null && value !== undefined ? String(value) : '-'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomTable;