import { TimesheetSummaryItem } from '@/global/GlobalUtils';

interface props {
  item: TimesheetSummaryItem;
}

const SummaryCard = ({ item }: props) => {
  const Icon = item.icon;
  return (
    <div className="flex flex-col gap-1 md:gap-2 rounded-2xl border border-[#E5E5E4] py-1 pl-3 pr-6 md:p-3 items-start justify-center w-fit md:w-34 md:h-34">
      <div className="rounded-xl p-1 md:p-2 " style={{ backgroundColor: item.bg }}>
        <Icon size={20} color={item.color} />
      </div>
      
        <p className="text-sm text-[#6B6763]">{item.label}</p>
        <p className="text-lg md:text-2xl font-semibold text-[#3D3936]">{item.value}</p>
      
    </div>
  );
};

export default SummaryCard;
