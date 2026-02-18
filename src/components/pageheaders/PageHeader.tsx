"use client"

import { useState } from 'react';
import { Calendar, Download, Funnel, Grid2X2, LayoutPanelTop, Network, Plus, Search } from 'lucide-react';
import { PageHeaderProps } from '@/global/GlobalUtils';



const PageHeader = (props: PageHeaderProps) => {
  const { isPeoplePage, value, onChange} = props
  const [activeView, setActiveView] = useState<'grid' | 'panel' | 'network'>('grid');

  const filterIcon = () => (
    <div className="p-3 border border-[#E5E5E4] m-auto rounded-[14px]">
      <Funnel size={18} />
    </div>
  );

  const downloadIcon = () => (
    <div className="p-3 border border-[#E5E5E4] m-auto rounded-[14px]">
      <Download size={18} />
    </div>
  );

  const peoplePagePart = () => (
    <div className="flex gap-2">
      {downloadIcon()}
      {filterIcon()}
      <button className='p-3 bg-[#3D3936] rounded-xl m-auto'>
        <Plus className='text-white' size={18} />
      </button>
      <div className='flex gap-1 rounded-[14px] p-1 border border-[#E5E5E4]'>
        <button
          onClick={() => setActiveView('grid')}
          className={`p-2 rounded-[10px] transition-colors ${activeView === 'grid' ? 'bg-[#3D3936]' : ''}`}
        >
          <Grid2X2 className={activeView === 'grid' ? 'text-white' : 'text-black'} size={18} />
        </button>
        <button
          onClick={() => setActiveView('panel')}
          className={`p-2 rounded-[10px] transition-colors ${activeView === 'panel' ? 'bg-[#3D3936]' : ''}`}
        >
          <LayoutPanelTop className={activeView === 'panel' ? 'text-white' : 'text-black'} size={18} />
        </button>
        <button
          onClick={() => setActiveView('network')}
          className={`p-2 rounded-[10px] transition-colors ${activeView === 'network' ? 'bg-[#3D3936]' : ''}`}
        >
          <Network className={activeView === 'network' ? 'text-white' : 'text-black'} size={18} />
        </button>
      </div>
    </div>
  );

  const timeSheetPart = () => (
    <div className="flex gap-2">
      <div className='py-2 px-4 rounded-[40px] border border-[#E5E5E4] flex justify-center items-center gap-3'>
        <Calendar size={18} />
        <p className='text-xs md:text-sm '>Nov 6, 2025 - Nov 6, 2025</p>
      </div>
      {filterIcon()}
      {downloadIcon()}
    </div>
  );

  return (
    <div className="flex flex-col gap-4 md:flex-row justify-between items-start md:items-center py-2">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-[#E5E5E4] rounded-[40px] py-2 pl-12 pr-4"
          placeholder="Search by Employee Name or Number"
        />
      </div>
      {isPeoplePage ? peoplePagePart() : timeSheetPart()}
    </div>
  );
};

export default PageHeader;